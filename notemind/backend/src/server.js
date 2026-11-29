require('dotenv').config();
const http = require('http');
const path = require('path');
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const { Server } = require('socket.io');

const { connectDB } = require('./config/db');
const { notFound, errorHandler } = require('./middleware/errorHandler');
const registerRoutes = require('./routes');
const attachLiveSocket = require('./socket/live');

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/notemind';

async function start() {
  const app = express();
  const server = http.createServer(app);

  app.use(cors({ origin: process.env.CORS_ORIGIN || '*', credentials: true }));
  app.use(express.json({ limit: '5mb' }));
  app.use(morgan('tiny'));

  app.get('/api/health', (req, res) => {
    res.json({
      status: 'ok',
      service: 'notemind-backend',
      demoMode: String(process.env.DEMO_MODE || 'true') === 'true',
      aiConfigured: Boolean(process.env.LLM_API_KEY),
      time: new Date().toISOString(),
    });
  });

  registerRoutes(app);

  app.use('/api', notFound);
  app.use(errorHandler);

  const io = new Server(server, {
    cors: { origin: process.env.CORS_ORIGIN || '*', methods: ['GET', 'POST'] },
  });
  attachLiveSocket(io);

  const clientDist = path.join(__dirname, '..', 'public');
  app.use(express.static(clientDist));
  app.get(/^(?!\/api).*/, (req, res, next) => {
    res.sendFile(path.join(clientDist, 'index.html'), (err) => (err ? next() : null));
  });

  // Start listening first so the app (and its health check) is reachable
  // immediately, even while the database connection is still being established.
  server.listen(PORT, () => console.log(`[server] NoteMind backend on :${PORT}`));

  connectDB(MONGO_URI)
    .then(() => console.log('[db] MongoDB connected'))
    .catch((err) => {
      console.error('[startup] MongoDB connection failed:', err.message);
      console.error('[startup] Continuing in degraded mode (in-memory demo only).');
    });
}

start().catch((err) => {
  console.error('[fatal]', err);
  process.exit(1);
});
