import pg from 'pg';

const TIMEOUT_MS = 5000;

/** Connects to the database, and rejects if it can't be reached. */
export async function connectDatabase(connectionString: string): Promise<pg.Pool> {
  const pool = new pg.Pool({
    connectionString,
    connectionTimeoutMillis: TIMEOUT_MS,
    query_timeout: TIMEOUT_MS,
    statement_timeout: TIMEOUT_MS,
  });

  // Without a listener, losing an idle connection would crash the server. The pool replaces it.
  pool.on('error', (error) => {
    console.error('Lost a database connection:', error.message);
  });

  try {
    await pool.query('SELECT 1');
  } catch (error) {
    throw new Error('Could not connect to the database. Is it running? Try: docker compose up -d', { cause: error });
  }
  return pool;
}
