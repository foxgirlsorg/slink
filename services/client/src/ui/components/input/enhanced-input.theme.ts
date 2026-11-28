import { cva } from 'class-variance-authority';
import type { VariantProps } from 'class-variance-authority';

export const inputVariants = cva(
  // Field look (fill, border, focus ring, invalid, disabled) comes from HeroUI's `.input`
  // class applied by the base input; only sizing and corner radius are set here.
  'transition-all duration-200',
  {
    variants: {
      variant: {
        modern: '',
      },
      size: {
        sm: 'h-8 px-3 text-sm',
        md: 'h-9 px-3 text-sm',
        lg: 'h-11 px-4 text-sm',
      },

      rounded: {
        sm: 'rounded-sm',
        md: 'rounded-md',
        lg: 'rounded-lg',
      },
      hasLeftIcon: {
        true: 'pl-12',
        false: '',
      },
      hasRightIcon: {
        true: 'pr-12',
        false: '',
      },
    },
    defaultVariants: {
      variant: 'modern',
      size: 'md',

      rounded: 'lg',
      hasLeftIcon: false,
      hasRightIcon: false,
    },
  },
);

export type InputVariants = VariantProps<typeof inputVariants>;
