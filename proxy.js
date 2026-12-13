import { next } from '@vercel/functions';

export default function proxy(request) {
  const userAgent = request.headers.get('user-agent') || '';

  // Allow common mobile browser user agents.
  const isMobile = /Android|iPhone|iPod|Mobile|Windows Phone|BlackBerry|Opera Mini|IEMobile/i.test(userAgent);

  // Only protect the landing page route. Static images remain accessible.
  if (new URL(request.url).pathname === '/' && !isMobile) {
    return new Response(
      '<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="robots" content="noindex,nofollow"><meta name="viewport" content="width=device-width,initial-scale=1"><title>404 - Page Not Found</title><style>body{margin:0;font-family:Arial,sans-serif;display:flex;align-items:center;justify-content:center;height:100vh;text-align:center;color:#000}h1{font-size:100px;margin:0}p{font-size:26px}</style></head><body><div><h1>404</h1><p>Page not found</p></div></body></html>',
      { status: 404, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
    );
  }

  return next();
}

export const config = {
  matcher: ['/']
};
