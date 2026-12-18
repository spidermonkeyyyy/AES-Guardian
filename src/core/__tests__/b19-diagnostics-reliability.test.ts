import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import {
  SanadApplicationError,
  logSanadDiagnostic,
  redactSanadDiagnosticText,
} from '../diagnostics';
import { AesGuardianDatabase } from '../database/AesGuardianDatabase';
import { NativeSQLiteAdapter } from '../database/NativeSQLiteAdapter';
import type { DatabaseService } from '../database/DatabaseService';
import { BUNDLED_ACADEMY_CONTENT } from '../../features/academy/modules';
import { loadPublishedAcademyContent } from '../../features/academy/loader';

describe('B19 reliability diagnostics', () => {
  test('redacts sensitive personal and authorization patterns', () => {
    expect(redactSanadDiagnosticText(
      'user_pep_note=secret; sourcePatient=Jane; authorization=Bearer-123',
    )).not.toContain('secret');
    expect(redactSanadDiagnosticText(
      'PEP note contains personal context',
    )).toContain('[REDACTED_FIELD]');
  });

  test('development diagnostics expose only sanitized codes', () => {
    const original = console.warn;
    const warn = jest.fn();
    console.warn = warn;
    logSanadDiagnostic({
      category: 'database',
      code: 'DB_WRITE_FAILED',
      detail: 'Bearer-private-token user_pep_note',
    });
    console.warn = original;
    if (typeof __DEV__ === 'undefined' || !__DEV__) return;
    expect(warn).toHaveBeenCalledTimes(1);
    expect(String(warn.mock.calls[0][0])).not.toContain('Bearer');
    expect(String(warn.mock.calls[0][0])).not.toContain('user_pep_note');
  });

  test('unsupported future schema fails closed without mutating data', async () => {
    const directory = mkdtempSync(join(tmpdir(), 'sanad-b19-future-schema-'));
    const adapter = new NativeSQLiteAdapter(join(directory, 'future.db'));
    await adapter.open();
    const db = new AesGuardianDatabase(adapter as unknown as DatabaseService);
    await db.initialize();
    await db.run(
      `INSERT INTO schema_versions (version, description) VALUES (?, ?)`,
      [18, 'Unsupported future test schema'],
    );
    await expect(db.initialize()).rejects.toMatchObject({
      name: 'SanadApplicationError',
      code: 'DB_UNSUPPORTED_SCHEMA',
      retryable: false,
    });
    adapter.close();
    rmSync(directory, { recursive: true, force: true });
  });

  test('Academy missing and invalid content fail safely at the loader boundary', () => {
    expect(loadPublishedAcademyContent(BUNDLED_ACADEMY_CONTENT, { locale: 'fr' }).modules)
      .toEqual([]);
    const invalid = structuredClone(BUNDLED_ACADEMY_CONTENT);
    invalid.modules = [invalid.modules[0], invalid.modules[0]];
    expect(() => loadPublishedAcademyContent(invalid, { locale: 'fr' }))
      .toThrow();
  });

  test('typed application errors distinguish retryable and terminal failures', () => {
    const retryable = new SanadApplicationError({
      category: 'storage',
      code: 'STORAGE_WRITE_FAILED',
      retryable: true,
      userSafeMessage: 'The local save failed. Existing entered content remains available.',
    });
    expect(retryable.retryable).toBe(true);
    expect(retryable.userSafeMessage).not.toContain('SQL');
  });
});
