import express from 'express';
import Session from '../models/Session.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();


// GET /api/sessions -> public published sessions
router.get('/sessions', async (req, res) => {
try {
const sessions = await Session.find({ status: 'published' }).sort({ created_at: -1 });
res.json(sessions);
} catch (e) {
console.error(e);
res.status(500).json({ error: 'Server error' });
}
});


// GET /api/my-sessions -> current user's sessions (draft + published)
router.get('/my-sessions', requireAuth, async (req, res) => {
try {
const sessions = await Session.find({ user_id: req.user.id }).sort({ updated_at: -1 });
res.json(sessions);
} catch (e) {
console.error(e);
res.status(500).json({ error: 'Server error' });
}
});

// GET /api/my-sessions/:id -> view a single user session
router.get('/my-sessions/:id', requireAuth, async (req, res) => {
try {
const s = await Session.findOne({ _id: req.params.id, user_id: req.user.id });
if (!s) return res.status(404).json({ error: 'Not found' });
res.json(s);
} catch (e) {
console.error(e);
res.status(500).json({ error: 'Server error' });
}
});


// Helper: upsert by optional id
async function upsertSession({ userId, body, status }) {
const { id, title = '', tags = [], json_file_url = '' } = body;
const normalizedTags = Array.isArray(tags)
? tags
: String(tags || '')
.split(',')
.map((t) => t.trim())
.filter(Boolean);


if (id) {
const doc = await Session.findOneAndUpdate(
{ _id: id, user_id: userId },
{ title, tags: normalizedTags, json_file_url, status },
{ new: true }
);
return doc;
}
return Session.create({ user_id: userId, title, tags: normalizedTags, json_file_url, status });
}

// POST /api/my-sessions/save-draft -> create or update draft
router.post('/my-sessions/save-draft', requireAuth, async (req, res) => {
try {
const doc = await upsertSession({ userId: req.user.id, body: req.body, status: 'draft' });
res.json({ saved: true, session: doc });
} catch (e) {
console.error(e);
res.status(500).json({ error: 'Server error' });
}
});


// POST /api/my-sessions/publish -> create or update as published
router.post('/my-sessions/publish', requireAuth, async (req, res) => {
try {
const doc = await upsertSession({ userId: req.user.id, body: req.body, status: 'published' });
res.json({ published: true, session: doc });
} catch (e) {
console.error(e);
res.status(500).json({ error: 'Server error' });
}
});


export default router;