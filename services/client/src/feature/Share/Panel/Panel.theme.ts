import { cardVariants } from '@heroui/styles/components/card';
import { tv } from 'tailwind-variants';

// `card` renders as a HeroUI card surface; `plain` renders without a surface.
const surface = cardVariants({ variant: 'default' }).base();

export const panel = tv({
  slots: {
    root: 'min-w-0 max-w-full',
    header: 'flex min-w-0 flex-wrap items-start justify-between gap-3',
    titleBlock: 'flex min-w-0 flex-1 items-start gap-3',
    textBlock: 'flex min-w-0 flex-col gap-1',
    titleRow:
      'min-w-0 font-semibold leading-tight text-foreground [overflow-wrap:anywhere]',
    description:
      'text-sm leading-snug text-foreground-muted [overflow-wrap:anywhere]',
    optionsSlot: 'flex max-w-full shrink-0 items-center',
    body: 'min-w-0',
    footer: 'flex min-w-0 flex-wrap items-center gap-3',
  },
  variants: {
    variant: {
      card: {
        root: [surface, 'p-4 sm:p-5 gap-4'].join(' '),
        header: 'mb-1',
        titleRow: 'text-base',
        footer: 'mt-2',
      },
      plain: { root: 'space-y-4', titleRow: 'text-sm' },
    },
  },
  defaultVariants: {
    variant: 'card',
  },
});
