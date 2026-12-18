jest.mock('@op-engineering/op-sqlite', () => ({
  open: jest.fn(),
  isSQLCipher: () => false,
  isLibsql: () => false,
}));

import { open } from '@op-engineering/op-sqlite';
import { DatabaseService } from '../DatabaseService';

const mockOpen = open as jest.MockedFunction<typeof open>;

describe('DatabaseService connection initialization', () => {
  afterEach(() => {
    DatabaseService.resetForTesting();
    mockOpen.mockReset();
  });

  it('shares in-flight open work until connection pragmas are ready', async () => {
    let releasePragmas: () => void = () => undefined;
    const pragmas = new Promise<void>(resolve => {
      releasePragmas = resolve;
    });
    const connection = {
      execute: jest.fn(async () => {
        await pragmas;
        return { rowsAffected: 0 };
      }),
      close: jest.fn(),
    };
    mockOpen.mockReturnValue(connection as never);
    const service = DatabaseService.getInstance({ name: 'open-concurrency.db' });

    const firstOpen = service.open();
    let secondResolved = false;
    const secondOpen = service.open().then(() => {
      secondResolved = true;
    });

    await Promise.resolve();
    expect(mockOpen).toHaveBeenCalledTimes(1);
    expect(secondResolved).toBe(false);

    releasePragmas();
    await Promise.all([firstOpen, secondOpen]);
    expect(connection.execute).toHaveBeenCalledTimes(2);
  });

  it('closes a connection whose setup fails and permits a fresh open attempt', async () => {
    const failedConnection = {
      execute: jest.fn().mockRejectedValue(new Error('PRAGMA failed')),
      close: jest.fn(),
    };
    const readyConnection = {
      execute: jest.fn().mockResolvedValue({ rowsAffected: 0 }),
      close: jest.fn(),
    };
    mockOpen
      .mockReturnValueOnce(failedConnection as never)
      .mockReturnValueOnce(readyConnection as never);
    const service = DatabaseService.getInstance({ name: 'open-retry.db' });

    await expect(service.open()).rejects.toThrow('PRAGMA failed');
    expect(failedConnection.close).toHaveBeenCalledTimes(1);

    await expect(service.open()).resolves.toBeUndefined();
    expect(mockOpen).toHaveBeenCalledTimes(2);
    expect(readyConnection.execute).toHaveBeenCalledTimes(2);
  });
});
