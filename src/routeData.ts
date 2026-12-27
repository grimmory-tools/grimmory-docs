import { defineRouteMiddleware } from '@astrojs/starlight/route-data';

export const onRequest = defineRouteMiddleware(({ url, locals }) => {
  if (url.pathname === '/api' || url.pathname.startsWith('/api/')) {
    locals.starlightRoute.entry.data.pagefind = false;
  }
});
