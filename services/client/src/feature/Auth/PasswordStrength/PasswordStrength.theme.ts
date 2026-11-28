import { cva } from 'class-variance-authority';

export const passwordStrengthBarVariants = cva(
  'h-1 min-w-0 flex-1 rounded-full transition-colors duration-200 motion-reduce:transition-none',
  {
    variants: {
      strength: {
        weak: 'bg-danger',
        fair: 'bg-warning',
        good: 'bg-warning',
        strong: 'bg-success',
        veryStrong: 'bg-success',
      },
      active: {
        true: '',
        false: 'bg-default',
      },
    },
    defaultVariants: {
      strength: 'weak',
      active: false,
    },
  },
);

export const passwordStrengthLabelVariants = cva(
  'shrink-0 whitespace-nowrap text-xs font-medium',
  {
    variants: {
      strength: {
        weak: 'text-danger',
        fair: 'text-warning',
        good: 'text-warning',
        strong: 'text-success',
        veryStrong: 'text-success',
      },
    },
    defaultVariants: {
      strength: 'weak',
    },
  },
);

export type { StrengthLevel } from './PasswordStrength.labels.svelte';
