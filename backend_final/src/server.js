'use strict';

// ── Must be the very first import so env vars are loaded before anything else ──
const { validateEnv, env } = require('./config/env');
validateEnv();

const http = require('http');
const { connectDB, disconnectDB } = require('./config/db');
const app = require('./app');

// ─── Create HTTP server ───────────────────────────────────────────────────────
const server = http.createServer(app);

// ─── Startup sequence ─────────────────────────────────────────────────────────
async function start() {
  // 1. Verify database is reachable before accepting traffic
  await connectDB();

  // 2. Start listening
  server.listen(env.port, () => {
    console.log(`\n🚀  VoyageSync API running`);
    console.log(`   ↳ Environment : ${env.nodeEnv}`);
    console.log(`   ↳ Port        : ${env.port}`);
    console.log(`   ↳ URL         : http://localhost:${env.port}/api`);
    console.log(`   ↳ Health      : http://localhost:${env.port}/api/health\n`);
  });
}

start().catch((err) => {
  console.error('[SERVER] ❌  Failed to start:', err.message);
  process.exit(1);
});

// ─── Graceful shutdown ────────────────────────────────────────────────────────
// Handles SIGTERM (Kubernetes/Docker) and SIGINT (Ctrl+C)

async function gracefulShutdown(signal) {
  console.log(`\n[SERVER] ${signal} received — shutting down gracefully...`);

  server.close(async () => {
    console.log('[SERVER] HTTP server closed.');
    await disconnectDB();
    console.log('[SERVER] Shutdown complete. Goodbye! 👋');
    process.exit(0);
  });

  // Force-kill if graceful shutdown takes too long (10s)
  setTimeout(() => {
    console.error('[SERVER] Forced shutdown after timeout.');
    process.exit(1);
  }, 10_000);
}

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT',  () => gracefulShutdown('SIGINT'));

// ─── Global safety nets ───────────────────────────────────────────────────────
// These should never trigger in a well-written app, but they prevent silent crashes.

process.on('uncaughtException', (err) => {
  console.error('[SERVER] 💥  Uncaught Exception:', err.message, err.stack);
  process.exit(1);
});

process.on('unhandledRejection', (reason) => {
  console.error('[SERVER] 💥  Unhandled Promise Rejection:', reason);
  process.exit(1);
});

module.exports = server;
