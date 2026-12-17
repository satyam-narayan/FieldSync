import {
  open,
  type NitroSQLiteConnection,
  type QueryResultRow,
} from 'react-native-nitro-sqlite';

let connection: NitroSQLiteConnection | undefined;

export const resetDb = () => {
  connection?.close();
  connection = undefined;
};

export const getDb = () => {
  if (connection) return connection;
  connection = open({ name: 'fieldsync.sqlite' });
  connection.execute(`
    CREATE TABLE IF NOT EXISTS visits (
      id TEXT PRIMARY KEY NOT NULL,
      shop TEXT NOT NULL,
      outcome TEXT NOT NULL,
      note TEXT NOT NULL,
      createdAt INTEGER NOT NULL,
      synced INTEGER NOT NULL,
      attempts INTEGER NOT NULL,
      retryAt INTEGER NOT NULL
    )
  `);
  connection.execute(`
    CREATE TABLE IF NOT EXISTS mock_visits (
      id TEXT PRIMARY KEY NOT NULL,
      shop TEXT NOT NULL,
      outcome TEXT NOT NULL,
      note TEXT NOT NULL,
      createdAt INTEGER NOT NULL
    )
  `);
  connection.execute(
    'CREATE INDEX IF NOT EXISTS visits_created_at ON visits (createdAt DESC)',
  );
  return connection;
};

export const queryRows = <T extends QueryResultRow>(
  sql: string,
  params: Array<string | number> = [],
) => getDb().execute<T>(sql, params).rows._array;
