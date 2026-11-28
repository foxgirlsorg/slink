import { cva } from 'class-variance-authority';

export const tagBadgeCollapsedVariants = cva('flex items-center gap-1', {
  variants: {
    disableHover: {
      true: '',
      false: 'group-hover:hidden',
    },
  },
  defaultVariants: {
    disableHover: false,
  },
});
