import { chipVariants } from '@heroui/styles/components/chip';
import { cva } from 'class-variance-authority';

export const visibilityBadgeContainerTheme = cva(
  'inline-flex max-w-full min-w-0 items-center gap-1.5 whitespace-nowrap font-medium transition-colors duration-200',
  {
    variants: {
      status: {
        public: chipVariants({ color: 'success', variant: 'soft' }),
        private: chipVariants({ color: 'warning', variant: 'soft' }),
      },
      variant: {
        default: 'rounded-lg px-2.5 py-1 text-xs',
        compact: 'rounded-md px-2 py-0.5 text-[11px]',
        pill: 'rounded-full px-3 py-1 text-xs',
        overlay: 'h-[26px] rounded-full px-2.5 py-1 text-[11px] shadow-surface',
      },
    },
    defaultVariants: {
      status: 'public',
      variant: 'default',
    },
  },
);

export const visibilityBadgeIconTheme = cva('shrink-0', {
  variants: {
    variant: {
      default: 'w-3.5 h-3.5',
      compact: 'w-3 h-3',
      pill: 'w-3.5 h-3.5',
      overlay: 'w-3 h-3',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export type VisibilityStatus = 'public' | 'private';
export type VisibilityBadgeVariant = 'default' | 'compact' | 'pill' | 'overlay';
