import * as applicationCore from '../../index';
import { initializeDatabase, getDatabase, resetDatabaseForTesting } from '../index';

describe('database application boundary', () => {
  it('does not expose infrastructure classes or test fixture controls from the application barrel', () => {
    for (const member of [
      'DatabaseService',
      'NativeSQLiteAdapter',
      'AesGuardianDatabase',
      'getDatabaseForTesting',
      'resetDatabaseForTesting',
    ]) {
      expect(Reflect.has(applicationCore, member)).toBe(false);
    }
  });

  it('fails closed if a test-only reset helper is called outside Jest', () => {
    const previousEnvironment = process.env.NODE_ENV;
    process.env.NODE_ENV = 'production';
    try {
      expect(() => resetDatabaseForTesting())
        .toThrow('resetDatabaseForTesting is available only in the test environment.');
    } finally {
      process.env.NODE_ENV = previousEnvironment;
    }
  });

  it('supports typed application-facing method spies without exposing private SQL or transaction members', async () => {
    resetDatabaseForTesting();
    await initializeDatabase();
    const db = getDatabase();

    expect(Reflect.has(db, 'execute')).toBe(false);
    expect(Reflect.has(db, 'transaction')).toBe(false);
    expect(Reflect.has(db, 'constructor')).toBe(false);
    expect((db as { execute?: unknown }).execute).toBeUndefined();
    expect((db as { transaction?: unknown }).transaction).toBeUndefined();

    const spy = jest.spyOn(db, 'listNurseIncidents').mockResolvedValue([]);
    await expect(db.listNurseIncidents(1)).resolves.toEqual([]);
    spy.mockRestore();

    expect(Reflect.has(db, 'execute')).toBe(false);
    expect(Reflect.has(db, 'transaction')).toBe(false);
  });

  it('blocks production public-method replacement and prototype access', async () => {
    resetDatabaseForTesting();
    await initializeDatabase();
    const db = getDatabase();
    const previousEnvironment = process.env.NODE_ENV;
    process.env.NODE_ENV = 'production';

    try {
      expect(Reflect.set(
        db,
        'listNurseIncidents',
        async () => [],
      )).toBe(false);
      expect(() => {
        Object.defineProperty(db, 'listNurseIncidents', {
          configurable: true,
          value: async () => [],
        });
      }).toThrow();
      expect(Reflect.getPrototypeOf(db)).toBeNull();
      expect(Reflect.setPrototypeOf(db, null)).toBe(false);
      expect((db as unknown as { execute?: unknown }).execute).toBeUndefined();
      expect((db as unknown as { transaction?: unknown }).transaction).toBeUndefined();
      expect(Reflect.ownKeys(db).some(key =>
        ['run', 'execute', 'query', 'transaction', 'db', 'constructor'].includes(String(key)),
      )).toBe(false);
    } finally {
      process.env.NODE_ENV = previousEnvironment;
    }
  });
});
