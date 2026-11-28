import type { Handle } from '@sveltejs/kit/hooks';

import { defineHook } from '../define';

// Short links answer differently per request kind (raw image redirect vs.
// post page), so caches must key on these request headers.
const SHORT_LINK_PATH = /^\/i\//;
const SHORT_LINK_VARY = 'Accept, Sec-Fetch-Dest, User-Agent';

const preventReroutedHtmlCaching: Handle = async ({ event, resolve }) => {
  const response = await resolve(event);

  if (SHORT_LINK_PATH.test(event.url.pathname)) {
    response.headers.set('Vary', SHORT_LINK_VARY);
  }

  if (!/^\/(image|collection)\//.test(event.url.pathname)) {
    return response;
  }

  const contentType = response.headers.get('content-type') ?? '';
  if (!contentType.includes('text/html')) {
    return response;
  }

  response.headers.set('Cache-Control', 'private, no-store');

  return response;
};

export default defineHook({ handle: preventReroutedHtmlCaching });
