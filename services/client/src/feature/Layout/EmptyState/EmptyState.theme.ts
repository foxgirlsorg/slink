import { emptyStateVariants } from '@heroui/styles/components/empty-state';
import { cva } from 'class-variance-authority';

const base = emptyStateVariants();

export const containerVariants = cva(`${base} w-full`, {
  variants: {
    kind: {
      'first-use': 'relative flex flex-1 flex-col justify-center p-0',
      'no-results':
        'flex items-center gap-4 rounded-2xl border border-border bg-surface px-4 py-3.5 text-foreground',
    },
  },
});

export const previewVariants = cva(
  'pointer-events-none absolute inset-x-0 top-0 max-h-56 overflow-hidden [mask-image:linear-gradient(to_bottom,black,transparent_85%)] sm:max-h-64',
);

export const contentVariants = cva(
  'relative flex flex-col items-center px-4 text-center',
  {
    variants: {
      withPreview: {
        true: 'pt-36 pb-10 sm:pt-44',
        false: 'py-10',
      },
    },
    defaultVariants: {
      withPreview: false,
    },
  },
);

export const titleVariants = cva(
  'font-semibold tracking-tight text-foreground',
  {
    variants: {
      kind: {
        'first-use': 'text-lg',
        'no-results': 'text-sm',
      },
    },
  },
);

export const descriptionVariants = cva('text-foreground-muted', {
  variants: {
    kind: {
      'first-use':
        'mt-2 max-w-md text-sm leading-relaxed text-foreground-muted',
      'no-results': 'mt-0.5 text-xs text-foreground-muted',
    },
  },
});

export const actionVariants = cva('min-w-0', {
  variants: {
    kind: {
      'first-use': 'mt-6 flex max-w-full flex-wrap justify-center gap-2',
      'no-results': 'shrink-0',
    },
  },
});

export const hintVariants = cva(
  'mt-4 inline-flex max-w-full items-center gap-2 text-xs text-foreground-muted',
);

export const hintIconVariants = cva(
  'flex size-5 shrink-0 items-center justify-center rounded-md bg-accent-soft text-accent-soft-foreground',
);

export const iconVariants = cva(
  'flex size-9 shrink-0 items-center justify-center rounded-lg',
  {
    variants: {
      tone: {
        default: 'bg-default text-foreground-muted',
        danger: 'bg-danger-soft text-danger-soft-foreground',
      },
    },
    defaultVariants: {
      tone: 'default',
    },
  },
);
