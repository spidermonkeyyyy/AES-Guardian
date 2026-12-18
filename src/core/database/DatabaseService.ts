/**
 * AES Guardian DatabaseService
 *
 * Low-level SQLite connection and query execution layer.
 * Wraps @op-engineering/op-sqlite to provide a stable internal API.
 *
 * Usage: obtain the singleton via DatabaseService.getInstance().
 */

import { type DB } from '@op-engineering/op-sqlite';
import { openSanadDatabase } from './DatabaseEncryption';
import {
  type DatabaseOptions,
  type MutationResult,
  type QueryResult,
  type QueryRow,
  type TransactionExecutor,
} from './types';

export class DatabaseService {
  private static instance: DatabaseService | null = null;
  private db: DB | null = null;
  private opening: Promise<void> | null = null;
  private transactionTail: Promise<void> = Promise.resolve();
  private readonly options: DatabaseOptions & { name: string; enableWAL: boolean };

  private constructor(options: DatabaseOptions) {
    this.options = {
      name: options.name,
      enableWAL: options.enableWAL ?? true,
      encryptionKeyProvider: options.encryptionKeyProvider,
    };
  }

  /** Return (or create) the singleton DatabaseService. */
  static getInstance(options?: DatabaseOptions): DatabaseService {
    if (!DatabaseService.instance) {
      if (!options) {
        throw new Error(
          'DatabaseService.getInstance: options are required on first call.',
        );
      }
      DatabaseService.instance = new DatabaseService(options);
    }
    return DatabaseService.instance;
  }

  /** Open the SQLite connection. Idempotent — safe to call multiple times. */
  async open(): Promise<void> {
    if (this.opening) {
      return this.opening;
    }
    if (this.db) {
      return; // already open
    }
    let connection: DB | null = null;
    const opening = (async () => {
      try {
        connection = await openSanadDatabase({
          name: this.options.name,
          encryptionKeyProvider: this.options.encryptionKeyProvider,
        });
        this.db = connection;
        if (this.options.enableWAL) {
          await this.execute('PRAGMA journal_mode = WAL;');
        }
        await this.execute('PRAGMA foreign_keys = ON;');
      } catch (error) {
        this.db = null;
        if (connection) {
          try {
            connection.close();
          } catch {
            // Preserve the initialization error if closing the failed connection also fails.
          }
        }
        throw error;
      }
    })();
    this.opening = opening;

    try {
      await opening;
    } finally {
      if (this.opening === opening) {
        this.opening = null;
      }
    }
  }

  /** Close the SQLite connection and reset state. */
  close(): void {
    this.opening = null;
    if (this.db) {
      this.db.close();
      this.db = null;
    }
  }

  /** Reset the singleton (for testing only). */
  static resetForTesting(): void {
    if (DatabaseService.instance) {
      DatabaseService.instance.close();
      DatabaseService.instance = null;
    }
  }

  private assertOpen(): DB {
    if (!this.db) {
      throw new Error(
        'DatabaseService: database is not open. Call open() first.',
      );
    }
    return this.db;
  }

  /**
   * Execute a statement that does not return rows (DDL, INSERT, UPDATE, DELETE).
   */
  async execute(
    sql: string,
    params: unknown[] = [],
  ): Promise<MutationResult> {
    return this.withTransactionLock(async () => {
      const db = this.assertOpen();
      const result = await db.execute(sql, params as never[]);
      return {
        rowsAffected: result.rowsAffected ?? 0,
        insertId: result.insertId !== undefined ? Number(result.insertId) : undefined,
      };
    });
  }

  /**
   * Execute a SELECT statement and return typed rows.
   */
  async query<T extends QueryRow = QueryRow>(
    sql: string,
    params: unknown[] = [],
  ): Promise<QueryResult<T>> {
    return this.withTransactionLock(async () => {
      const db = this.assertOpen();
      const result = await db.execute(sql, params as never[]);
      const rows: T[] = [];
      if (result.rows) {
        if (typeof (result.rows as any).item === 'function') {
          for (let i = 0; i < (result.rows as any).length; i++) {
            rows.push((result.rows as any).item(i) as T);
          }
        } else if (Array.isArray(result.rows)) {
          for (let i = 0; i < result.rows.length; i++) {
            rows.push(result.rows[i] as T);
          }
        }
      }
      return { rows };
    });
  }

  /**
   * Execute multiple statements inside a single transaction.
   * Rolls back automatically on error and re-throws.
   */
  async transaction<T = void>(
    fn: (tx: TransactionExecutor) => Promise<T>,
    options: { immediate?: boolean } = {},
  ): Promise<T> {
    return this.withTransactionLock(() =>
      this.transactionInternal(fn, options.immediate === true),
    );
  }

  private async withTransactionLock<T>(operation: () => Promise<T>): Promise<T> {
    const previous = this.transactionTail;
    let release!: () => void;
    this.transactionTail = new Promise<void>(resolve => {
      release = resolve;
    });
    await previous;
    try {
      return await operation();
    } finally {
      release();
    }
  }

  private async transactionInternal<T = void>(
    fn: (tx: TransactionExecutor) => Promise<T>,
    immediate = false,
  ): Promise<T> {
    const db = this.assertOpen();
    await db.execute(immediate ? 'BEGIN IMMEDIATE;' : 'BEGIN;');
    let completed = false;
    try {
      const tx: TransactionExecutor = {
        isCompleted: () => completed,
        execute: async (sql, params = []) => {
          if (completed) {
            throw new Error(
              'TransactionContextError: Cannot execute statement on completed or rolled back transaction.',
            );
          }
          const result = await db.execute(sql, params as never[]);
          return {
            rowsAffected: result.rowsAffected ?? 0,
            insertId:
              result.insertId !== undefined
                ? Number(result.insertId)
                : undefined,
          };
        },
        query: async <R extends QueryRow = QueryRow>(
          sql: string,
          params: unknown[] = [],
        ): Promise<QueryResult<R>> => {
          if (completed) {
            throw new Error(
              'TransactionContextError: Cannot execute query on completed or rolled back transaction.',
            );
          }
          const result = await db.execute(sql, params as never[]);
          const rows: R[] = [];
          if (result.rows) {
            if (typeof (result.rows as any).item === 'function') {
              for (let i = 0; i < (result.rows as any).length; i++) {
                rows.push((result.rows as any).item(i) as R);
              }
            } else if (Array.isArray(result.rows)) {
              for (let i = 0; i < result.rows.length; i++) {
                rows.push(result.rows[i] as R);
              }
            }
          }
          return { rows };
        },
      };
      const result = await fn(tx);
      await db.execute('COMMIT;');
      return result;
    } catch (err) {
      try {
        await db.execute('ROLLBACK;');
      } catch (rollbackError) {
        throw new Error(
          `Transaction failed and rollback also failed; database state is uncertain. ` +
          `Original error: ${String(err)}. Rollback error: ${String(rollbackError)}`,
        );
      }
      throw err;
    } finally {
      completed = true;
    }
  }
}
