import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

import { connectDB } from './src/db.js';
import ticketRoutes from './src/routes/ticketRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8080;
const ORIGIN = process.env.ALLOWED_ORIGIN || '*';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.static(path.join(__dirname, 'public')));

app.use(cors({ origin: ORIGIN }));
app.use(express.json());
app.use(morgan('dev'));

app.get('/health', (_req, res) => res.json({ ok: true, ts: new Date().toISOString() }));
app.use('/api', ticketRoutes);

connectDB(process.env.MONGO_URI)
  .then(() => app.listen(PORT, () => console.log(`running on http://localhost:${PORT}`)))
  .catch((err) => {
    console.error('DB error:', err.message);
    process.exit(1);
  });
