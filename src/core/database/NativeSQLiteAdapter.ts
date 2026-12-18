/**
 * Genuine Native SQLite Adapter for Unit & Migration Tests.
 *
 * Uses Node.js built-in 'node:sqlite' (DatabaseSync) to run real SQLite
 * engine with genuine PRAGMA checks, foreign-key enforcement, and table alterations.
 */

// Use require to safely load node:sqlite
const { DatabaseSync } = require('node:sqlite');

import {
  type MutationResult,
  type QueryResult,
  type QueryRow,
  type TransactionExecutor,
} from './types';

export class NativeSQLiteAdapter {
  private db: any;
  private transactionTail: Promise<void> = Promise.resolve();

  constructor(databasePath = ':memory:') {
    this.db = new DatabaseSync(databasePath);
    this.db.exec('PRAGMA foreign_keys = ON;');
  }

  async open(): Promise<void> {
    // Already open in constructor
  }

  async execute(sql: string, params: unknown[] = []): Promise<MutationResult> {
    return this.withTransactionLock(async () => {
      const stmt = this.db.prepare(sql);
      const result = stmt.run(...params);
      return {
        rowsAffected: Number(result.changes),
        insertId: Number(result.lastInsertRowid),
      };
    });
  }

  async query<T = QueryRow>(sql: string, params: unknown[] = []): Promise<QueryResult<T>> {
    return this.withTransactionLock(async () => {
      const stmt = this.db.prepare(sql);
      const rows = stmt.all(...params) as T[];
      return { rows };
    });
  }

  async transaction<T>(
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

  private async transactionInternal<T>(
    fn: (tx: TransactionExecutor) => Promise<T>,
    immediate: boolean,
  ): Promise<T> {
    this.db.exec(immediate ? 'BEGIN IMMEDIATE;' : 'BEGIN TRANSACTION;');
    let completed = false;
    try {
      const tx: TransactionExecutor = {
        isCompleted: () => completed,
        execute: async (sql: string, params: unknown[] = []): Promise<MutationResult> => {
          if (completed) {
            throw new Error(
              'TransactionContextError: Cannot execute statement on completed or rolled back transaction.',
            );
          }
          const stmt = this.db.prepare(sql);
          const result = stmt.run(...params);
          return {
            rowsAffected: Number(result.changes),
            insertId: Number(result.lastInsertRowid),
          };
        },
        query: async <R = QueryRow>(sql: string, params: unknown[] = []): Promise<QueryResult<R>> => {
          if (completed) {
            throw new Error(
              'TransactionContextError: Cannot execute query on completed or rolled back transaction.',
            );
          }
          const stmt = this.db.prepare(sql);
          const rows = stmt.all(...params) as R[];
          return { rows };
        },
      };
      const res = await fn(tx);
      this.db.exec('COMMIT;');
      return res;
    } catch (err) {
      try {
        this.db.exec('ROLLBACK;');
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

  close(): void {
    if (this.db) {
      try {
        this.db.close();
      } catch {
        // ignore
      }
      this.db = null;
    }
  }
}
