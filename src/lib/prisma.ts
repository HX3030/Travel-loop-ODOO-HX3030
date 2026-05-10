import { PrismaClient } from '../generated/prisma';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { createPool } from 'mariadb';

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function parseMysqlUrl(url: string) {
  const u = new URL(url);
  return {
    host: u.hostname,
    port: parseInt(u.port || '3306'),
    user: u.username || 'root',
    password: u.password || '',
    database: u.pathname.replace(/^\//, ''),
    connectionLimit: 5,
  };
}

function createPrismaClient(): PrismaClient {
  const pool = createPool(parseMysqlUrl(process.env.DATABASE_URL!));
  const adapter = new PrismaMariaDb(pool);
  return new PrismaClient({ adapter } as ConstructorParameters<typeof PrismaClient>[0]);
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
