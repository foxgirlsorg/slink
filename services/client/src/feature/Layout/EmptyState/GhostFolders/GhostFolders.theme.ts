import { skeletonVariants } from '@heroui/styles/components/skeleton';
import { cva } from 'class-variance-authority';

export const ghostFoldersVariants = cva(
  'mx-auto grid w-full max-w-md grid-cols-2 gap-3 sm:max-w-lg sm:grid-cols-3 sm:gap-4',
);

export const ghostFolderCardVariants = cva(
  'min-w-0 rounded-2xl border border-border bg-surface-secondary p-4',
);

export const ghostFolderIconVariants = cva(
  `${skeletonVariants({ animationType: 'pulse' })} mb-4 h-8 w-10 rounded-md`,
);

export const ghostFolderBarVariants = cva(
  `${skeletonVariants({ animationType: 'pulse' })} h-2 rounded-full`,
  {
    variants: {
      width: {
        long: 'mb-2 w-2/3',
        short: 'w-2/5',
      },
    },
    defaultVariants: {
      width: 'long',
    },
  },
);
