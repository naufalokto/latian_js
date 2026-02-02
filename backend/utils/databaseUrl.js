// Helper function to generate DATABASE_URL for Prisma
// from individual environment variables

function getDatabaseUrl() {
  // If DATABASE_URL is already set, use it
  if (process.env.DATABASE_URL) {
    return process.env.DATABASE_URL;
  }

  // Otherwise, construct from individual env vars
  const host = process.env.DB_HOST || 'localhost';
  const port = process.env.DB_PORT || 5432;
  const user = process.env.DB_USER || 'latian_user';
  const password = process.env.DB_PASSWORD || 'latian_password';
  const database = process.env.DB_NAME || 'latian_db';

  // Format: postgresql://user:password@host:port/database
  return `postgresql://${user}:${password}@${host}:${port}/${database}?schema=public`;
}

module.exports = getDatabaseUrl;
