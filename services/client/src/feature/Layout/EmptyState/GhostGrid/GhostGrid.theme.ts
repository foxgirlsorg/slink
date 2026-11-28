import { skeletonVariants } from '@heroui/styles/components/skeleton';
import { cva } from 'class-variance-authority';

export const ghostGridVariants = cva(
  'mx-auto grid w-full max-w-md grid-cols-4 gap-3 sm:max-w-lg sm:gap-4',
);

export const ghostTileVariants = cva(
  `${skeletonVariants({ animationType: 'pulse' })} aspect-[4/3] rounded-2xl`,
);
