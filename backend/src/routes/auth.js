import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { requireAdmin } from '../middleware/auth.js';

const router = Router();
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { error: 'Too many login attempts. Please try again later.' },
});

router.post('/login', loginLimiter, async (request, response) => {
  const { email, password } = request.body || {};
  const adminEmail = process.env.ADMIN_EMAIL;
  const passwordHash = process.env.ADMIN_PASSWORD_HASH;
  const jwtSecret = process.env.JWT_SECRET;

  if (!adminEmail || !passwordHash || !jwtSecret) {
    return response.status(503).json({ error: 'Admin authentication is not configured.' });
  }
  if (typeof email !== 'string' || typeof password !== 'string') {
    return response.status(400).json({ error: 'Email and password are required.' });
  }

  const emailMatches = email.trim().toLowerCase() === adminEmail.trim().toLowerCase();
  const passwordMatches = await bcrypt.compare(password, passwordHash);
  if (!emailMatches || !passwordMatches) {
    return response.status(401).json({ error: 'Invalid email or password.' });
  }

  const token = jwt.sign({ email: adminEmail }, jwtSecret, { expiresIn: '12h' });
  return response.json({ token, email: adminEmail });
});

router.get('/verify', requireAdmin, (request, response) => {
  response.json({ authenticated: true, email: request.admin.email });
});

export default router;
