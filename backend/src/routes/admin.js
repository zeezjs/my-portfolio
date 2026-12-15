import { Router } from 'express';
import crypto from 'node:crypto';
import multer from 'multer';
import { requireSupabase } from '../config/supabase.js';
import { requireAdmin } from '../middleware/auth.js';
import {
  apiError,
  buildToRow,
  graphicToRow,
  toBuild,
  toGraphic,
  toWriting,
  writingToRow,
} from '../utils/portfolio.js';

const router = Router();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024, files: 1 },
  fileFilter: (_request, file, callback) => {
    if (!['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif'].includes(file.mimetype)) {
      callback(new Error('Only JPEG, PNG, WebP, GIF, and AVIF images are allowed.'));
      return;
    }
    callback(null, true);
  },
});

router.use(requireAdmin);

function assertRecord(record, label) {
  if (!record || typeof record !== 'object' || Array.isArray(record)) {
    const error = new Error(`${label} payload is required.`);
    error.status = 400;
    throw error;
  }
  if (!record.title || !record.summary && label !== 'Writing') {
    const error = new Error(`${label} title and required content are missing.`);
    error.status = 400;
    throw error;
  }
  if (label === 'Writing' && (!record.title || !record.excerpt)) {
    const error = new Error('Writing title and excerpt are required.');
    error.status = 400;
    throw error;
  }
  if (label === 'Build' && !['web', 'embedded'].includes(record.category || 'web')) {
    const error = new Error('Build category must be web or embedded.');
    error.status = 400;
    throw error;
  }
  if (label === 'Document' && !['cv', 'graphics'].includes(record.kind)) {
    const error = new Error('Document kind must be cv or graphics.');
    error.status = 400;
    throw error;
  }
}

async function createItem(table, request, response, mapper, label) {
  try {
    const client = requireSupabase();
    assertRecord(request.body, label);
    const { data: current, error: countError } = await client
      .from(table)
      .select('sort_order')
      .order('sort_order', { ascending: false })
      .limit(1);
    if (countError) throw countError;
    const sortOrder = (current?.[0]?.sort_order ?? -1) + 1;
    const record = mapper(request.body, sortOrder);
    record.id = request.body.id || crypto.randomUUID();

    const { data, error } = await client.from(table).insert(record).select('*').single();
    if (error) throw error;
    response.status(201).json(mapForTable(table, data));
  } catch (error) {
    apiError(error, response);
  }
}

function mapForTable(table, row) {
  if (table === 'builds') return toBuild(row);
  if (table === 'graphics') return toGraphic(row);
  return toWriting(row);
}

async function patchItem(table, request, response, mapper, label) {
  try {
    const client = requireSupabase();
    const { data: existing, error: readError } = await client
      .from(table)
      .select('*')
      .eq('id', request.params.id)
      .maybeSingle();
    if (readError) throw readError;
    if (!existing) return response.status(404).json({ error: `${label} not found.` });

    const existingPublic = mapForTable(table, existing);
    const nextPublic = { ...existingPublic, ...request.body, id: existing.id };
    assertRecord(nextPublic, label);
    const nextRow = mapper(nextPublic, existing.sort_order);
    delete nextRow.id;
    const { data, error } = await client
      .from(table)
      .update({ ...nextRow, updated_at: new Date().toISOString() })
      .eq('id', request.params.id)
      .select('*')
      .single();
    if (error) throw error;
    response.json(mapForTable(table, data));
  } catch (error) {
    apiError(error, response);
  }
}

async function deleteItem(table, request, response) {
  try {
    const client = requireSupabase();
    const { data, error } = await client
      .from(table)
      .delete()
      .eq('id', request.params.id)
      .select('id')
      .maybeSingle();
    if (error) throw error;
    if (!data) return response.status(404).json({ error: 'Record not found.' });
    response.status(204).end();
  } catch (error) {
    apiError(error, response);
  }
}

router.post('/builds', (request, response) => createItem('builds', request, response, buildToRow, 'Build'));
router.patch('/builds/:id', (request, response) => patchItem('builds', request, response, buildToRow, 'Build'));
router.delete('/builds/:id', (request, response) => deleteItem('builds', request, response));

router.post('/graphics', (request, response) => createItem('graphics', request, response, graphicToRow, 'Graphic'));
router.patch('/graphics/:id', (request, response) => patchItem('graphics', request, response, graphicToRow, 'Graphic'));
router.delete('/graphics/:id', (request, response) => deleteItem('graphics', request, response));

router.post('/writing', (request, response) => createItem('writing', request, response, writingToRow, 'Writing'));
router.patch('/writing/:id', (request, response) => patchItem('writing', request, response, writingToRow, 'Writing'));
router.delete('/writing/:id', (request, response) => deleteItem('writing', request, response));

router.post('/documents/upload-url', async (request, response) => {
  const { kind, fileName, fileType } = request.body || {};
  if (!['cv', 'graphics'].includes(kind) || typeof fileName !== 'string' || !fileName.trim()) {
    return response.status(400).json({ error: 'A valid document kind and filename are required.' });
  }
  if (fileType !== 'application/pdf') {
    return response.status(415).json({ error: 'Only PDF documents are supported.' });
  }

  try {
    const client = requireSupabase();
    const bucket = process.env.SUPABASE_STORAGE_BUCKET || 'portfolio-media';
    const safeName = fileName.trim().replace(/[^a-zA-Z0-9._-]/g, '-').toLowerCase();
    const path = `documents/${kind}/${crypto.randomUUID()}-${safeName}`;
    const { data, error } = await client.storage.from(bucket).createSignedUploadUrl(path);
    if (error) throw error;
    const { data: publicData } = client.storage.from(bucket).getPublicUrl(path);
    response.status(201).json({ ...data, path, bucket, publicUrl: publicData.publicUrl });
  } catch (error) {
    apiError(error, response);
  }
});

router.put('/documents', async (request, response) => {
  const { kind, title, fileName, url, storagePath } = request.body || {};
  if (
    !['cv', 'graphics'].includes(kind)
    || typeof title !== 'string' || !title.trim()
    || typeof fileName !== 'string' || !fileName.trim()
    || typeof url !== 'string' || !url.trim()
    || typeof storagePath !== 'string' || !storagePath.trim()
  ) {
    return response.status(400).json({ error: 'Document metadata is incomplete.' });
  }

  try {
    const client = requireSupabase();
    const record = {
      id: kind,
      kind,
      title: title.trim(),
      file_name: fileName.trim(),
      url: url.trim(),
      storage_path: storagePath.trim(),
    };
    const { data, error } = await client
      .from('documents')
      .upsert(record)
      .select('*')
      .single();
    if (error) throw error;
    response.status(200).json(toDocument(data));
  } catch (error) {
    apiError(error, response);
  }
});

router.get('/inquiries', async (_request, response) => {
  try {
    const client = requireSupabase();
    const { data, error } = await client.from('inquiries').select('*').order('created_at', { ascending: false });
    if (error) throw error;
    response.json(data);
  } catch (error) {
    apiError(error, response);
  }
});

router.patch('/inquiries/:id', async (request, response) => {
  const { status } = request.body || {};
  if (!['new', 'read', 'archived'].includes(status)) {
    return response.status(400).json({ error: 'Status must be new, read, or archived.' });
  }
  try {
    const client = requireSupabase();
    const { data, error } = await client
      .from('inquiries')
      .update({ status })
      .eq('id', request.params.id)
      .select('*')
      .maybeSingle();
    if (error) throw error;
    if (!data) return response.status(404).json({ error: 'Inquiry not found.' });
    response.json(data);
  } catch (error) {
    apiError(error, response);
  }
});

router.delete('/inquiries/:id', async (request, response) => {
  try {
    const client = requireSupabase();
    const { data, error } = await client
      .from('inquiries')
      .delete()
      .eq('id', request.params.id)
      .select('id')
      .maybeSingle();
    if (error) throw error;
    if (!data) return response.status(404).json({ error: 'Inquiry not found.' });
    response.status(204).end();
  } catch (error) {
    apiError(error, response);
  }
});

router.post('/upload', (request, response, next) => {
  upload.single('file')(request, response, (error) => {
    if (error) {
      error.status = error instanceof multer.MulterError ? 400 : 415;
      next(error);
      return;
    }
    next();
  });
}, async (request, response) => {
  if (!request.file) return response.status(400).json({ error: 'An image file is required.' });
  try {
    const client = requireSupabase();
    const bucket = process.env.SUPABASE_STORAGE_BUCKET || 'portfolio-media';
    const extension = request.file.mimetype.split('/')[1].replace('jpeg', 'jpg');
    const path = `${new Date().toISOString().slice(0, 10)}/${crypto.randomUUID()}.${extension}`;
    const { error } = await client.storage
      .from(bucket)
      .upload(path, request.file.buffer, {
        contentType: request.file.mimetype,
        upsert: false,
      });
    if (error) throw error;
    const { data } = client.storage.from(bucket).getPublicUrl(path);
    response.status(201).json({ url: data.publicUrl });
  } catch (error) {
    apiError(error, response);
  }
});

router.post('/github-tech', async (request, response) => {
  const repoUrl = request.body?.repoUrl;
  let url;
  try {
    url = new URL(repoUrl);
  } catch {
    return response.status(400).json({ error: 'Enter a valid GitHub repository URL.' });
  }
  const segments = url.pathname.split('/').filter(Boolean);
  if (url.protocol !== 'https:' || url.hostname !== 'github.com' || segments.length < 2) {
    return response.status(400).json({ error: 'Enter a valid GitHub repository URL.' });
  }

  const owner = segments[0];
  const repository = segments[1].replace(/\.git$/i, '');
  const apiUrl = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repository)}`;
  const headers = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
  };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

  try {
    const [languagesResponse, repoResponse] = await Promise.all([
      fetch(`${apiUrl}/languages`, { headers, signal: AbortSignal.timeout(10000) }),
      fetch(apiUrl, { headers, signal: AbortSignal.timeout(10000) }),
    ]);
    if (languagesResponse.status === 403 || repoResponse.status === 403) {
      return response.status(429).json({ error: 'GitHub rate limit reached. Try again later.' });
    }
    if (languagesResponse.status === 404 || repoResponse.status === 404) {
      return response.status(404).json({ error: 'Repository not found or is private.' });
    }
    if (!languagesResponse.ok || !repoResponse.ok) {
      return response.status(502).json({ error: 'GitHub could not retrieve repository details.' });
    }
    const [languages, repositoryData] = await Promise.all([
      languagesResponse.json(),
      repoResponse.json(),
    ]);
    response.json({
      technologies: [...new Set([
        ...Object.keys(languages),
        ...(Array.isArray(repositoryData.topics) ? repositoryData.topics : []),
      ])],
    });
  } catch (error) {
    apiError(error, response);
  }
});

export default router;
