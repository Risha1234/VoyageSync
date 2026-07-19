'use strict';

const { PrismaClient } = require('@prisma/client');
const { env } = require('./env');

// ─── Singleton Prisma Client ──────────────────────────────────────────────────
// In development, attach the client to `global` to prevent multiple instances
// being created on hot-reload (a common issue with module caching).
// In production, always create a fresh single instance.

let prisma;

if (env.isProd) {
  prisma = new PrismaClient({
    log: ['error'],
  });
} else {
  if (!global.__prisma) {
    global.__prisma = new PrismaClient({
      log: ['query', 'info', 'warn', 'error'],
    });
  }
  prisma = global.__prisma;
}

// ─── Database connectivity check ─────────────────────────────────────────────
async function connectDB() {
  try {
    await prisma.$connect();
    console.log('[DB] ✅  PostgreSQL connected via Prisma.');
  } catch (error) {
    console.error('[DB] ❌  Database connection failed:', error.message);
    process.exit(1);
  }
}

async function disconnectDB() {
  await prisma.$disconnect();
  console.log('[DB] 🔌  Prisma client disconnected.');
}

module.exports = { prisma, connectDB, disconnectDB };
