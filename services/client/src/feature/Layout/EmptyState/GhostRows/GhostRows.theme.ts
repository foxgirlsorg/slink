import { skeletonVariants } from '@heroui/styles/components/skeleton';
import { cva } from 'class-variance-authority';

export const ghostRowsVariants = cva(
  'mx-auto flex w-full max-w-md flex-col gap-2.5 sm:max-w-lg',
);

export const ghostRowVariants = cva(
  'flex min-w-0 items-center gap-3 rounded-2xl border border-border bg-surface-secondary px-3.5 py-2.5',
);

export const ghostRowThumbVariants = cva(
  `${skeletonVariants({ animationType: 'pulse' })} size-8 shrink-0 rounded-lg`,
);

export const ghostRowBarVariants = cva(
  `${skeletonVariants({ animationType: 'pulse' })} h-2 rounded-full`,
  {
    variants: {
      width: {
        long: 'min-w-0 flex-1',
        short: 'w-1/4 shrink-0',
      },
    },
    defaultVariants: {
      width: 'long',
    },
  },
);
