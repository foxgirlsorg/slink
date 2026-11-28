import { skeletonVariants } from '@heroui/styles/components/skeleton';
import { cva } from 'class-variance-authority';

export const ghostChipsVariants = cva(
  'mx-auto flex w-full max-w-md flex-wrap justify-center gap-2.5 sm:max-w-lg',
);

export const ghostChipVariants = cva(
  `${skeletonVariants({ animationType: 'pulse' })} h-7 rounded-full`,
  {
    variants: {
      width: {
        sm: 'w-14',
        md: 'w-20',
        lg: 'w-28',
      },
    },
    defaultVariants: {
      width: 'md',
    },
  },
);
