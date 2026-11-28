import { tv } from 'tailwind-variants';

// The short link is shown as a HeroUI-style field: the URL truncates inside
// the field and the copy control stays on one line at every width.
export const shortLink = tv({
  slots: {
    copy: 'group/copy flex w-full min-w-0 max-w-full cursor-pointer items-center gap-2 rounded-field border border-field-border bg-field px-3 py-2 text-field-foreground transition-colors hover:border-field-border-hover hover:bg-field-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus/40',
    meta: 'min-w-0 flex-1 truncate font-mono text-sm',
    srOnly: 'sr-only',
    copyIcon:
      'h-4 w-4 shrink-0 text-foreground-muted transition-colors group-hover/copy:text-foreground',
  },
  variants: {
    copied: {
      true: {
        copyIcon: 'text-success-text',
      },
    },
  },
});
