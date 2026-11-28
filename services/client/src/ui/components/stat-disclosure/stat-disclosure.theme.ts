import { disclosureVariants } from '@heroui/styles/components/disclosure';
import { cva } from 'class-variance-authority';

const disclosure = disclosureVariants();

export const statDisclosureContainerTheme = cva(
  ['relative min-w-0 rounded-xl border'],
  {
    variants: {
      variant: {
        indigo: 'border-accent-soft bg-accent-soft text-foreground',
      },
    },
    defaultVariants: {
      variant: 'indigo',
    },
  },
);

export const statDisclosureTriggerTheme = cva(
  [
    'flex w-full min-w-0 items-center gap-3 rounded-xl p-4 text-left text-foreground',
    'cursor-pointer outline-none transition-colors duration-150 motion-reduce:transition-none',
    'focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background',
  ],
  {
    variants: {
      variant: {
        indigo: 'hover:bg-accent-soft-hover',
      },
    },
    defaultVariants: {
      variant: 'indigo',
    },
  },
);

export const statDisclosureIconTileTheme = cva(
  [
    'flex size-10 shrink-0 items-center justify-center rounded-lg shadow-surface',
  ],
  {
    variants: {
      variant: {
        indigo: 'bg-primary text-accent-foreground',
      },
    },
    defaultVariants: {
      variant: 'indigo',
    },
  },
);

export const statDisclosureIconTheme = cva(['size-5']);

export const statDisclosureLabelTheme = cva(
  ['truncate text-xs font-medium uppercase tracking-wide'],
  {
    variants: {
      variant: {
        indigo: 'text-accent-soft-foreground',
      },
    },
    defaultVariants: {
      variant: 'indigo',
    },
  },
);

export const statDisclosureValueTheme = cva([
  'truncate text-sm font-semibold text-foreground',
]);

/** HeroUI disclosure indicator. It rotates while `data-expanded="true"` is set on it. */
export const statDisclosureChevronTheme = cva([
  disclosure.indicator(),
  'size-5 text-foreground-subtle',
]);

export const statDisclosureContentTheme = cva([
  'overflow-hidden motion-reduce:animate-none',
  'data-[state=closed]:animate-collapsible-up',
  'data-[state=open]:animate-collapsible-down',
]);

export type StatDisclosureVariant = 'indigo';
