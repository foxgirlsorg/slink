import { alertVariants } from '@heroui/styles/components/alert';
import { cva } from 'class-variance-authority';

// HeroUI alert status (`alert--accent|success|warning|danger`) supplies the
// status colour; the inline notice drops the card surface and shadow.
const alertBase = (status: 'accent' | 'success' | 'warning' | 'danger') =>
  `${alertVariants({ status }).base()} block shadow-none`;

export const NoticeTheme = cva(``, {
  variants: {
    variant: {
      info: `${alertBase('accent')} bg-accent-soft/40`,
      success: `${alertBase('success')} bg-success-soft/40`,
      warning: `${alertBase('warning')} bg-warning-soft/40`,
      error: `${alertBase('danger')} bg-danger-soft/40`,
    },
    appearance: {
      bordered: 'border-l-2 rounded-r',
      subtle: 'rounded-lg',
    },
    size: {
      xs: 'text-xs px-3 py-2',
      sm: 'text-xs px-3 py-2',
      md: 'text-sm px-4 py-3',
      lg: 'text-base px-5 py-4',
    },
  },
  compoundVariants: [
    {
      variant: 'info',
      appearance: 'bordered',
      class: 'border-accent/70',
    },
    {
      variant: 'success',
      appearance: 'bordered',
      class: 'border-success/70',
    },
    {
      variant: 'warning',
      appearance: 'bordered',
      class: 'border-warning/70',
    },
    {
      variant: 'error',
      appearance: 'bordered',
      class: 'border-danger/70',
    },
  ],
  defaultVariants: {
    appearance: 'bordered',
  },
});
