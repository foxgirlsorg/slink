import { tv } from 'tailwind-variants';

export const timeline = tv({
  slots: {
    root: 'flex min-w-0 flex-col gap-7',
    group: 'flex min-w-0 flex-col',
    label:
      'min-w-0 pb-2 text-xs font-medium text-foreground-muted [overflow-wrap:anywhere]',
  },
});
