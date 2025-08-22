import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.routes.js';
import sessionRoutes from './routes/sessions.routes.js';

dotenv.config();
const app = express();

app.use(express.json());
app.use(morgan('dev'));
app.use(cors({ origin: process.env.CORS_ORIGIN?.split(',') || '*', credentials: true }));

app.use('/api/auth', authRoutes);
app.use('/api', sessionRoutes);

app.get('/health', (req, res) => res.json({ ok: true }));


// Mongo + start
const PORT = process.env.PORT || 5000;
mongoose
.connect(process.env.MONGODB_URI, { dbName: 'arvyax' })
.then(() => {
console.log('MongoDB connected');
app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
})
.catch((err) => {
console.error('Mongo connection error:', err.message);
process.exit(1);
});