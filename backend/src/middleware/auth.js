import jwt from 'jsonwebtoken';

export function requireAdmin(request, response, next) {
  const authorization = request.get('authorization') || '';
  const [scheme, token] = authorization.split(' ');

  if (scheme !== 'Bearer' || !token) {
    return response.status(401).json({ error: 'Authentication required.' });
  }

  if (!process.env.JWT_SECRET) {
    return response.status(503).json({ error: 'Admin authentication is not configured.' });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    if (typeof payload !== 'object' || !payload.email) {
      return response.status(401).json({ error: 'Invalid authentication token.' });
    }

    request.admin = { email: payload.email };
    return next();
  } catch {
    return response.status(401).json({ error: 'Invalid or expired authentication token.' });
  }
}
