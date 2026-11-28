import { alertVariants } from '@heroui/styles/components/alert';
import { cva } from 'class-variance-authority';

// Feedback card built on the HeroUI alert recipe. Each legacy tone maps to a
// HeroUI status; the tint uses HeroUI soft tokens.
type Status = 'default' | 'accent' | 'success' | 'warning' | 'danger';

const alertBase = (status: Status): string => alertVariants({ status }).base();

export const InfoCardTheme = cva(
  'min-w-0 rounded-xl transition-colors [overflow-wrap:anywhere]',
  {
    variants: {
      variant: {
        default: [alertBase('default'), 'bg-surface-secondary'].join(' '),
        info: [alertBase('accent'), 'bg-accent-soft'].join(' '),
        success: [alertBase('success'), 'bg-success-soft'].join(' '),
        warning: [alertBase('warning'), 'bg-warning-soft'].join(' '),
        danger: [alertBase('danger'), 'bg-danger-soft'].join(' '),
        rose: [alertBase('danger'), 'bg-danger-soft'].join(' '),
        purple: [alertBase('accent'), 'bg-accent-soft'].join(' '),
        neutral: [alertBase('default'), 'bg-surface-secondary'].join(' '),
      },
      size: {
        sm: 'p-3',
        md: 'p-4',
        lg: 'p-6',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
    },
  },
);

export const InfoCardIconTheme = cva('mt-0.5 shrink-0', {
  variants: {
    variant: {
      default: 'text-foreground-muted',
      info: 'text-accent-soft-foreground',
      success: 'text-success-soft-foreground',
      warning: 'text-warning-soft-foreground',
      danger: 'text-danger-soft-foreground',
      rose: 'text-danger-soft-foreground',
      purple: 'text-accent-soft-foreground',
      neutral: 'text-foreground-muted',
    },
    size: {
      sm: 'size-4',
      md: 'size-5',
      lg: 'size-6',
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'md',
  },
});

export const InfoCardTitleTheme = cva(
  'mb-1 min-w-0 font-semibold leading-tight [overflow-wrap:anywhere]',
  {
    variants: {
      variant: {
        default: 'text-foreground',
        info: 'text-accent-soft-foreground',
        success: 'text-success-soft-foreground',
        warning: 'text-warning-soft-foreground',
        danger: 'text-danger-soft-foreground',
        rose: 'text-danger-soft-foreground',
        purple: 'text-accent-soft-foreground',
        neutral: 'text-foreground',
      },
      size: {
        sm: 'text-xs',
        md: 'text-sm',
        lg: 'text-base',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
    },
  },
);

export const InfoCardContentTheme = cva('[overflow-wrap:anywhere]', {
  variants: {
    variant: {
      default: 'text-foreground-muted',
      info: 'text-foreground-muted',
      success: 'text-foreground-muted',
      warning: 'text-foreground-muted',
      danger: 'text-foreground-muted',
      rose: 'text-foreground-muted',
      purple: 'text-foreground-muted',
      neutral: 'text-foreground-muted',
    },
    size: {
      sm: 'text-xs',
      md: 'text-sm',
      lg: 'text-base',
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'md',
  },
});
