const fs = require('fs');
const path = require('path');

const schemaPath = path.join(__dirname, 'prisma', 'schema.prisma');

// Load environment variables from .env.local and .env if they exist (since raw node doesn't load them automatically)
function loadEnv() {
  const envPaths = [
    path.join(__dirname, '.env.local'),
    path.join(__dirname, '.env')
  ];

  for (const envPath of envPaths) {
    if (fs.existsSync(envPath)) {
      const content = fs.readFileSync(envPath, 'utf8');
      const lines = content.split('\n');
      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('#')) continue;
        const match = trimmed.match(/^([^=]+)=(.*)$/);
        if (match) {
          const key = match[1].trim();
          let val = match[2].trim();
          // Remove quotes if present
          if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
            val = val.substring(1, val.length - 1);
          }
          if (!process.env[key]) {
            process.env[key] = val;
          }
        }
      }
    }
  }
}

loadEnv();

const databaseUrl = process.env.DATABASE_URL || '';
const isPlaceholder = databaseUrl.includes('[YOUR-PASSWORD]') || databaseUrl.includes('[YOUR-PROJECT-REF]') || databaseUrl.includes('your-');
const isPostgres = (databaseUrl.startsWith('postgres') || databaseUrl.startsWith('postgresql')) && !isPlaceholder;

try {
  let schema = fs.readFileSync(schemaPath, 'utf8');

  // Find the datasource db block
  const datasourceRegex = /datasource db \{[\s\S]*?\}/;

  let newDatasource = '';
  if (isPostgres) {
    newDatasource = `datasource db {
  provider = "postgresql"
}`;
    console.log('[db-setup] Configuring Prisma schema for PostgreSQL (Prisma 7)...');
  } else {
    newDatasource = `datasource db {
  provider = "sqlite"
}`;
    console.log('[db-setup] Configuring Prisma schema for SQLite (Prisma 7)...');
  }

  schema = schema.replace(datasourceRegex, newDatasource);
  fs.writeFileSync(schemaPath, schema, 'utf8');
  console.log('[db-setup] Prisma schema updated successfully.');
} catch (error) {
  console.error('[db-setup] Error updating Prisma schema:', error);
  process.exit(1);
}
