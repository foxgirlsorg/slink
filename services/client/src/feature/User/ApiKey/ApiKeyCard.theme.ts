import { cva } from 'class-variance-authority';

export const apiKeyIconContainerVariants = cva(
  'flex size-10 shrink-0 items-center justify-center rounded-xl',
  {
    variants: {
      status: {
        expired: 'bg-danger-soft',
        active: 'bg-warning-soft',
        permanent: 'bg-success-soft',
      },
    },
    defaultVariants: {
      status: 'permanent',
    },
  },
);

export const apiKeyIconVariants = cva('size-5 shrink-0', {
  variants: {
    status: {
      expired: 'text-danger-soft-foreground',
      active: 'text-warning-soft-foreground',
      permanent: 'text-success-soft-foreground',
    },
  },
  defaultVariants: {
    status: 'permanent',
  },
});

export type ApiKeyStatus = 'expired' | 'active' | 'permanent';
