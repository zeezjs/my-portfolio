import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { mailer } from '../config/mailer.js';
import { requireSupabase } from '../config/supabase.js';
import { apiError, toBuild, toDocument, toGraphic, toWriting } from '../utils/portfolio.js';

const router = Router();
const inquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { error: 'Too many inquiry attempts. Please try again later.' },
});

router.get('/health', async (_request, response) => {
  try {
    const client = requireSupabase();
    const [buildsResult, documentsResult] = await Promise.all([
      client.from('builds').select('id, category').limit(1),
      client.from('documents').select('id').limit(1),
    ]);
    const error = buildsResult.error || documentsResult.error;
    if (error?.code === 'PGRST204' || error?.code === '42703') {
      return response.status(503).json({
        status: 'error',
        database: 'connected',
        schema: 'outdated',
        message: 'Apply the latest backend/db/schema.sql migration.',
      });
    }
    if (error) throw error;
    response.json({ status: 'ok', database: 'connected' });
  } catch (error) {
    console.error('Health check failed:', error);
    response.status(503).json({ status: 'error', database: 'unavailable' });
  }
});

router.get('/portfolio', async (_request, response) => {
  try {
    const client = requireSupabase();
    const [buildsResult, graphicsResult, writingResult] = await Promise.all([
      client.from('builds').select('*').order('sort_order').order('created_at'),
      client.from('graphics').select('*').order('sort_order').order('created_at'),
      client.from('writing').select('*').order('sort_order').order('created_at', { ascending: false }),
    ]);

    const error = buildsResult.error || graphicsResult.error || writingResult.error;
    if (error) throw error;

    response.json({
      builds: buildsResult.data.map(toBuild),
      graphics: graphicsResult.data.map(toGraphic),
      writing: writingResult.data.map(toWriting),
    });

    router.get('/documents', async (_request, response) => {
      try {
        const client = requireSupabase();
        const { data, error } = await client
          .from('documents')
          .select('*')
          .order('kind');
        if (error) throw error;
        response.json(data.map(toDocument));
      } catch (error) {
        apiError(error, response);
      }
    });
  } catch (error) {
    apiError(error, response);
  }
});

router.post('/inquiries', inquiryLimiter, async (request, response) => {
  const { name, email, message, focus = [], timeline = '', reference = '' } = request.body || {};
  if (
    typeof name !== 'string' || !name.trim()
    || typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    || typeof message !== 'string' || !message.trim()
  ) {
    return response.status(400).json({ error: 'Valid name, email, and message are required.' });
  }
  if (!Array.isArray(focus) || focus.some((item) => typeof item !== 'string')) {
    return response.status(400).json({ error: 'Focus must be a list of labels.' });
  }

  try {
    const client = requireSupabase();
    const inquiry = {
      name: name.trim().slice(0, 200),
      email: email.trim().slice(0, 320),
      message: message.trim().slice(0, 10000),
      focus,
      timeline: typeof timeline === 'string' ? timeline.slice(0, 100) : '',
      reference_url: typeof reference === 'string' ? reference.slice(0, 2048) : '',
    };
    const { data, error } = await client.from('inquiries').insert(inquiry).select('id').single();
    if (error) throw error;

    if (mailer && process.env.CONTACT_RECEIVER_EMAIL) {
      try {
        await mailer.sendMail({
          from: process.env.SMTP_FROM || process.env.SMTP_USER,
          to: process.env.CONTACT_RECEIVER_EMAIL,
          replyTo: inquiry.email,
          subject: `Portfolio inquiry from ${inquiry.name}`,
          text: [
            `Name: ${inquiry.name}`,
            `Email: ${inquiry.email}`,
            `Focus: ${focus.join(', ') || 'Not specified'}`,
            `Timeline: ${inquiry.timeline || 'Not specified'}`,
            `Reference: ${inquiry.reference_url || 'Not provided'}`,
            '',
            inquiry.message,
          ].join('\n'),
        });
      } catch (mailError) {
        console.error('Inquiry saved, but notification email failed:', mailError);
      }
    } else {
      console.warn('Inquiry saved; SMTP or CONTACT_RECEIVER_EMAIL is not configured.');
    }

    response.status(201).json({ submitted: true, id: data.id });
  } catch (error) {
    apiError(error, response);
  }
});

export default router;
