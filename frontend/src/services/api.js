const configuredApiUrl = (import.meta.env.VITE_API_URL || '').trim().replace(/\/+$/, '');
const API_BASE = configuredApiUrl || (import.meta.env.DEV ? 'http://localhost:4000' : '');
const TOKEN_KEY = 'zeez_portfolio_admin_token';

function dataUrlToBlob(dataUrl) {
  const [metadata, encoded] = dataUrl.split(',');
  const mimeType = metadata.match(/data:([^;]+)/)?.[1] || 'image/webp';
  const binary = window.atob(encoded);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index);
  }
  return new Blob([bytes], { type: mimeType });
}

export function getAdminToken() {
  return window.sessionStorage.getItem(TOKEN_KEY);
}

function setAdminToken(token) {
  window.sessionStorage.setItem(TOKEN_KEY, token);
}

export function clearAdminToken() {
  window.sessionStorage.removeItem(TOKEN_KEY);
}

async function request(path, options = {}, authenticated = false) {
  if (!API_BASE) {
    throw new Error('Backend URL is not configured. Set VITE_API_URL in the frontend deployment environment.');
  }

  const headers = new Headers(options.headers || {});
  if (!(options.body instanceof FormData)) headers.set('Content-Type', 'application/json');
  if (authenticated) {
    const token = getAdminToken();
    if (token) headers.set('Authorization', `Bearer ${token}`);
  }

  const response = await fetch(`${API_BASE}${path}`, { ...options, headers });
  if (response.status === 401 && authenticated) {
    clearAdminToken();
    window.dispatchEvent(new CustomEvent('portfolio:unauthorized'));
  }

  const data = response.status === 204 ? null : await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(data?.error || `Request failed (${response.status}).`);
  }
  return data;
}

export const api = {
  getPortfolio: () => request('/api/portfolio'),
  submitInquiry: (payload) =>
    request('/api/inquiries', { method: 'POST', body: JSON.stringify(payload) }),
  login: async (email, password) => {
    const result = await request('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    setAdminToken(result.token);
    return result;
  },
  verify: () => request('/api/auth/verify', {}, true),
  admin: (path, method = 'GET', payload) =>
    request(
      `/api/admin${path}`,
      {
        method,
        ...(payload === undefined ? {} : { body: JSON.stringify(payload) }),
      },
      true,
    ),
  uploadImage: async (file) => {
    const { compressImageFile } = await import('../utils/media');
    const compressedDataUrl = await compressImageFile(file);
    const compressedBlob = dataUrlToBlob(compressedDataUrl);
    const extension = compressedBlob.type.split('/')[1] || 'webp';
    const compressedFile = new File(
      [compressedBlob],
      `${file.name.replace(/\.[^.]+$/, '') || 'portfolio-image'}.${extension}`,
      { type: compressedBlob.type },
    );
    const body = new FormData();
    body.append('file', compressedFile);
    return request('/api/admin/upload', { method: 'POST', body }, true);
  },
  githubTech: (repoUrl) =>
    request(
      '/api/admin/github-tech',
      { method: 'POST', body: JSON.stringify({ repoUrl }) },
      true,
    ),
};
