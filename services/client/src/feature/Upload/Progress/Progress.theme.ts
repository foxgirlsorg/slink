import { cva } from 'class-variance-authority';

export const UploadProgressNumberTheme = cva('font-light tracking-tight', {
  variants: {
    size: {
      sm: 'text-3xl',
      md: 'text-4xl sm:text-5xl',
      lg: 'text-5xl sm:text-6xl',
    },
    shimmer: {
      true: 'text-foreground-soft animate-pulse motion-reduce:animate-none',
      false: 'text-foreground',
    },
    animated: {
      true: 'tabular-nums',
      false: '',
    },
  },
  defaultVariants: {
    size: 'sm',
    animated: false,
    shimmer: false,
  },
});

export const UploadProgressStatusIconTheme = cva('w-5 h-5', {
  variants: {
    status: {
      completed: 'text-foreground-soft',
      error: 'text-danger',
      cancelled: 'text-foreground-subtle',
      pending: 'text-border-strong',
    },
  },
});
