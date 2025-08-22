import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const router = express.Router();

// POST /api/auth/register
router.post('/register', async (req, res) => {
try {
const { email, password } = req.body;
if (!email || !password) return res.status(400).json({ error: 'Email and password required' });

const exists = await User.findOne({ email });
if (exists) return res.status(409).json({ error: 'Email already registered' });

const password_hash = await bcrypt.hash(password, 10);
const user = await User.create({ email, password_hash });

return res.status(201).json({ id: user._id, email: user.email });
} catch (e) {
console.error(e);
return res.status(500).json({ error: 'Server error' });
}
});


// POST /api/auth/login
router.post('/login', async (req, res) => {
try {
const { email, password } = req.body;
const user = await User.findOne({ email });
if (!user) return res.status(401).json({ error: 'Invalid credentials' });

const ok = await bcrypt.compare(password, user.password_hash);
if (!ok) return res.status(401).json({ error: 'Invalid credentials' });

const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, { expiresIn: '7d' });
return res.json({ token, user: { id: user._id, email: user.email } });
} catch (e) {
console.error(e);
return res.status(500).json({ error: 'Server error' });
}
});


export default router;