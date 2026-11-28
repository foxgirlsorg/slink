import { cva } from 'class-variance-authority';

export const imageCardVariants = cva(
  'group break-inside-avoid overflow-hidden rounded-xl border bg-surface text-surface-foreground transition-shadow duration-200 hover:shadow-surface',
  {
    variants: {
      selected: {
        true: 'border-primary ring-2 ring-focus',
        false: '',
      },
      border: {
        subtle: 'border-border/60',
        token: 'border-border',
      },
    },
    compoundVariants: [
      {
        selected: false,
        class: 'hover:border-border-strong',
      },
    ],
    defaultVariants: {
      selected: false,
      border: 'subtle',
    },
  },
);

export const imageListRowVariants = cva(
  'group relative flex w-full min-w-0 flex-col overflow-hidden rounded-xl border border-border bg-surface text-surface-foreground transition-shadow duration-200 hover:shadow-surface @xl:flex-row',
  {
    variants: {
      selected: {
        true: 'border-primary ring-2 ring-focus',
        false: '',
      },
      selectionMode: {
        true: 'cursor-pointer',
        false: '',
      },
    },
    compoundVariants: [
      {
        selected: false,
        class: 'hover:border-border-strong',
      },
    ],
    defaultVariants: {
      selected: false,
      selectionMode: false,
    },
  },
);
