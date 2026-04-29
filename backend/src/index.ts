import express from 'express';
import { createServer } from 'http';
import { Server as SocketServer } from 'socket.io';
import cors from 'cors';
import helmet from 'helmet';
import { authRouter } from './routes/auth';
import { submissionsRouter } from './routes/submissions';
import { modulesRouter } from './routes/modules';
import { authenticateToken } from './middleware/auth';

const app = express();
const httpServer = createServer(app);

// Environment variables
const PORT = process.env.PORT_BACKEND || 3001;
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';

// Socket.io setup for real-time AI generation streaming
const io = new SocketServer(httpServer, {
  cors: { origin: FRONTEND_URL }
});

// Middleware
app.use(helmet());
app.use(cors({ origin: FRONTEND_URL }));
app.use(express.json({ limit: '50mb' }));

// Routes
app.use('/api/auth', authRouter);
app.use('/api/submissions', authenticateToken, submissionsRouter);
app.use('/api/modules', authenticateToken, modulesRouter);

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', timestamp: new Date() });
});

// Start server
httpServer.listen(PORT, () => {
  console.log(`RegIQ Backend API listening on port ${PORT}`);
});

// Socket connection handling
io.on('connection', (socket) => {
  console.log('Client connected to real-time socket:', socket.id);
  
  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});
