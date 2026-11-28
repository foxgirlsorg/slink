import { chipVariants } from '@heroui/styles/components/chip';
import { cva } from 'class-variance-authority';
import type { VariantProps } from 'class-variance-authority';

export const overlayBadgeBaseClass =
  'inline-flex min-w-0 max-w-full items-center whitespace-nowrap transition-colors duration-300';

export const overlayBadgeSurfaceClass = `${chipVariants({ variant: 'secondary', size: 'sm' })} gap-1.5 bg-surface/95 text-foreground-soft shadow-surface`;

export const overlayBadgeContainerTheme = cva(overlayBadgeBaseClass, {
  variants: {
    variant: {
      overlay: overlayBadgeSurfaceClass,
      compact: `${chipVariants({ variant: 'tertiary', size: 'sm' })} gap-1.5 bg-surface-secondary`,
    },
  },
  defaultVariants: {
    variant: 'overlay',
  },
});

export const overlayBadgeIconTheme = cva('shrink-0', {
  variants: {
    variant: {
      overlay: 'h-3 w-3 text-foreground-soft',
      compact: 'h-3 w-3 text-foreground-muted',
    },
  },
  defaultVariants: {
    variant: 'overlay',
  },
});

export const overlayBadgeValueTheme = cva('min-w-0 truncate font-medium', {
  variants: {
    variant: {
      overlay: 'text-[11px] text-foreground-soft',
      compact: 'text-xs text-foreground-soft',
    },
  },
  defaultVariants: {
    variant: 'overlay',
  },
});

export type OverlayBadgeVariant = NonNullable<
  VariantProps<typeof overlayBadgeContainerTheme>['variant']
>;
