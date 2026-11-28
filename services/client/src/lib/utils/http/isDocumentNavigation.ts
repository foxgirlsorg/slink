/**
 * Decides whether a request is a top-level browser document navigation
 * (a person opening a link in a tab), as opposed to a sub-resource request
 * such as an <img>, CSS background, curl, or a proxy fetch.
 *
 * - When `Sec-Fetch-Dest` is present, only the value `document` counts.
 * - When it is absent, fall back to `Accept` containing `text/html`.
 */
export function isDocumentNavigation(
  secFetchDest: string | null | undefined,
  accept: string | null | undefined,
): boolean {
  if (secFetchDest !== null && secFetchDest !== undefined) {
    return secFetchDest.trim().toLowerCase() === /* @wc-ignore */ 'document';
  }

  return (accept ?? '').toLowerCase().includes(/* @wc-ignore */ 'text/html');
}
