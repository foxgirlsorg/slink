import { cva } from 'class-variance-authority';

export const userAvatarVariants = cva('shrink-0 rounded-xl', {
  variants: {
    size: {
      xs: 'size-4',
      sm: 'size-6',
      md: 'size-8',
      lg: 'size-10',
      xl: 'size-12',
      '2xl': 'size-16',
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

export const userAvatarFallbackVariants = cva(
  'flex items-center justify-center rounded-xl bg-accent-soft font-semibold text-accent-soft-foreground',
  {
    variants: {
      size: {
        xs: 'text-[0.7em]',
        sm: 'text-xs',
        md: 'text-xs',
        lg: 'text-sm',
        xl: 'text-base',
        '2xl': 'text-lg',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
);

export type UserAvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
