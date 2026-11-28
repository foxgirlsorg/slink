import { error, redirect } from '@sveltejs/kit';

import { crawlerDetect } from '#lib/utils/http/CrawlerDetect.js';
import { isDocumentNavigation } from '#lib/utils/http/isDocumentNavigation.js';
import { API_URL } from '$app/env/private';

import type { ImageListingItem } from '@slink/api/Response/Image/ImageListingResponse';

import type { PageServerLoad } from './$types';

type OgMeta = {
  url: string;
  title: string;
  description: string;
  imageUrl: string;
  mimeType: string;
  width: string;
  height: string;
};

async function resolveShortCode(
  code: string,
  apiUrl: string,
  fetch: typeof globalThis.fetch,
): Promise<string> {
  const response = await fetch(`${apiUrl}/i/${code}`, {
    redirect: 'manual',
  });

  if (response.status !== 302 && response.status !== 301) {
    error(response.status);
  }

  const location = response.headers.get(/* @wc-ignore */ 'Location');
  if (!location) {
    error(502);
  }

  return location;
}

function resolveUrl(origin: string, location: string): string {
  if (location.startsWith('/')) {
    return `${origin}${location}`;
  }

  return location;
}

function parseImageLocation(
  location: string,
): { imageId: string; ext: string } | null {
  const match = location.match(/\/image\/([^.]+)\.(\w+)/);
  if (!match) {
    return null;
  }

  const [, imageId, ext] = match;
  return { imageId, ext };
}

async function fetchPublicImage(
  imageId: string,
  apiUrl: string,
  fetch: typeof globalThis.fetch,
): Promise<ImageListingItem | null> {
  try {
    const metaResponse = await fetch(`${apiUrl}/api/image/${imageId}/public`);
    if (metaResponse.ok) {
      const body = (await metaResponse.json()) as { data?: ImageListingItem };
      return body.data ?? null;
    }
  } catch {
    console.warn('Failed to fetch image metadata, using defaults');
  }

  return null;
}

function buildOgMeta(
  item: ImageListingItem | null,
  code: string,
  origin: string,
  imageUrl: string,
  ext: string,
): OgMeta {
  const defaults: OgMeta = {
    url: `${origin}/i/${code}`,
    title: code,
    description: '',
    imageUrl,
    mimeType: `image/${ext}`,
    width: '',
    height: '',
  };

  if (!item) {
    return defaults;
  }

  return {
    ...defaults,
    title: item.attributes.fileName || code,
    description: item.attributes.description || '',
    mimeType: item.metadata.mimeType || defaults.mimeType,
    width: item.metadata.width ? String(item.metadata.width) : '',
    height: item.metadata.height ? String(item.metadata.height) : '',
  };
}

export const load: PageServerLoad = async ({
  params,
  fetch,
  request,
  url,
  locals,
}) => {
  const apiUrl = API_URL || 'http://localhost:8080';
  const location = await resolveShortCode(params.code, apiUrl, fetch);
  const imageUrl = resolveUrl(url.origin, location);

  // `?raw` always forces the raw image, whatever the client.
  if (url.searchParams.has('raw')) {
    redirect(302, imageUrl, { external: true });
  }

  const userAgent = request.headers.get(/* @wc-ignore */ 'User-Agent');
  const image = parseImageLocation(location);

  if (crawlerDetect.isCrawler(userAgent)) {
    const item = image
      ? await fetchPublicImage(image.imageId, apiUrl, fetch)
      : null;

    return {
      ogMeta: buildOgMeta(
        item,
        params.code,
        url.origin,
        imageUrl,
        image?.ext ?? '',
      ),
      post: null,
    };
  }

  // Non-navigation requests (<img>, CSS, curl, ShareX, camo proxy, ...) keep
  // getting the raw image redirect.
  const isNavigation = isDocumentNavigation(
    request.headers.get(/* @wc-ignore */ 'Sec-Fetch-Dest'),
    request.headers.get(/* @wc-ignore */ 'Accept'),
  );
  if (!isNavigation || !image) {
    redirect(302, imageUrl, { external: true });
  }

  // Prefer the authenticated client (so the session applies), then fall back
  // to the unauthenticated public fetch.
  let item: ImageListingItem | null;
  try {
    item = await locals.api.image.getPublicImageById(image.imageId);
  } catch {
    item = await fetchPublicImage(image.imageId, apiUrl, fetch);
  }

  // Private image, not found, etc. -> keep the old behaviour.
  if (!item) {
    redirect(302, imageUrl, { external: true });
  }

  return {
    ogMeta: buildOgMeta(item, params.code, url.origin, imageUrl, image.ext),
    post: { ...item, url: imageUrl },
  };
};
