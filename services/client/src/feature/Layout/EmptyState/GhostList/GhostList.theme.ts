import { skeletonVariants } from '@heroui/styles/components/skeleton';
import { cva } from 'class-variance-authority';

export const ghostListVariants = cva(
  'mx-auto flex w-full max-w-md flex-col gap-3 sm:max-w-lg',
);

export const ghostListRowVariants = cva(
  'flex min-w-0 items-center gap-4 rounded-2xl border border-border bg-surface-secondary p-3',
);

export const ghostListThumbVariants = cva(
  `${skeletonVariants({ animationType: 'pulse' })} size-11 shrink-0 rounded-lg`,
);

export const ghostListBarVariants = cva(
  `${skeletonVariants({ animationType: 'pulse' })} h-2 rounded-full`,
  {
    variants: {
      width: {
        long: 'w-3/5',
        short: 'w-1/3',
      },
    },
    defaultVariants: {
      width: 'long',
    },
  },
);

export const ghostListPillVariants = cva(
  `${skeletonVariants({ animationType: 'pulse' })} h-6 w-16 shrink-0 rounded-full`,
);
