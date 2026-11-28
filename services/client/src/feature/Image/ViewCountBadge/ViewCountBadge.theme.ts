import { cva } from 'class-variance-authority';

import {
  overlayBadgeBaseClass,
  overlayBadgeSurfaceClass,
} from '../OverlayBadge.theme';

export const viewCountBadgeContainerTheme = cva(overlayBadgeBaseClass, {
  variants: {
    variant: {
      card: 'gap-3 rounded-lg border border-border bg-surface px-3 py-2 hover:bg-surface-secondary',
      compact:
        'gap-2 rounded-md bg-surface-secondary px-2 py-1.5 hover:bg-default',
      overlay: overlayBadgeSurfaceClass,
      badge:
        'gap-2 rounded-lg border border-border bg-surface-secondary px-3 py-2',
    },
  },
  defaultVariants: {
    variant: 'card',
  },
});

export const viewCountBadgeIconWrapperTheme = cva(
  'flex shrink-0 items-center justify-center rounded-full',
  {
    variants: {
      variant: {
        card: 'h-8 w-8 bg-default',
        compact: '',
        overlay: '',
        badge: '',
      },
    },
    defaultVariants: {
      variant: 'card',
    },
  },
);

export const viewCountBadgeIconTheme = cva('shrink-0', {
  variants: {
    variant: {
      card: 'h-4 w-4 text-foreground-muted',
      compact: 'h-3 w-3 text-foreground-muted',
      overlay: 'h-3 w-3 text-foreground-soft',
      badge: 'h-4 w-4 text-foreground-muted',
    },
  },
  defaultVariants: {
    variant: 'card',
  },
});

export const viewCountBadgeLabelTheme = cva(
  'font-medium text-foreground-muted',
  {
    variants: {
      variant: {
        card: 'text-xs',
        compact: 'hidden',
        overlay: 'hidden',
        badge: 'hidden',
      },
    },
    defaultVariants: {
      variant: 'card',
    },
  },
);

export const viewCountBadgeValueTheme = cva('min-w-0 truncate font-medium', {
  variants: {
    variant: {
      card: 'text-sm text-foreground-soft',
      compact: 'text-xs text-foreground-soft',
      overlay: 'text-[11px] text-foreground-soft',
      badge: 'text-sm font-medium text-foreground-soft',
    },
  },
  defaultVariants: {
    variant: 'card',
  },
});

export type ViewCountBadgeVariant = 'card' | 'compact' | 'overlay' | 'badge';
