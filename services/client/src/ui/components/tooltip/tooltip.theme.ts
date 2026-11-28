import { tooltipVariants as heroTooltip } from '@heroui/styles/components/tooltip';
import { cva } from 'class-variance-authority';

const heroTooltipSlots = heroTooltip();

/**
 * Tooltip surface. HeroUI `tooltip` supplies the overlay background, radius and
 * shadow. Legacy variant names are kept; status variants use HeroUI solid
 * status tokens. Long words wrap instead of overflowing (HeroUI's `break-all`
 * is overridden).
 */
export const tooltipVariants = cva(
  [
    heroTooltipSlots.base(),
    'z-50 max-w-[min(20rem,calc(100vw-1.5rem))] origin-[--bits-tooltip-content-transform-origin] break-words overflow-hidden animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2',
  ],
  {
    variants: {
      variant: {
        default: 'bg-overlay text-overlay-foreground',
        subtle: 'bg-overlay text-overlay-foreground',
        glass: 'bg-overlay text-overlay-foreground',
        contrast: 'bg-foreground text-background font-medium',
        floating: 'bg-overlay text-overlay-foreground',
        minimal: 'bg-overlay text-foreground-muted',
        success: 'bg-success text-success-foreground',
        destructive: 'bg-danger text-danger-foreground',
        info: 'bg-accent text-accent-foreground',
        warning: 'bg-warning text-warning-foreground',
        primary: 'bg-accent text-accent-foreground',
        secondary: 'bg-default text-default-foreground',
        dark: 'bg-foreground text-background',
      },
      size: {
        xs: 'px-2 py-1 text-xs',
        sm: 'px-2.5 py-1.5 text-xs',
        md: 'px-3 py-2 text-sm',
        lg: 'px-4 py-2.5 text-sm',
        xl: 'px-5 py-3 text-base',
      },
      rounded: {
        none: 'rounded-none',
        sm: 'rounded-sm',
        md: 'rounded-md',
        lg: 'rounded-lg',
        xl: 'rounded-xl',
        full: 'rounded-full',
      },
      width: {
        auto: 'w-auto',
        fit: 'w-fit',
        xs: 'w-24 max-w-full',
        sm: 'w-32 max-w-full',
        md: 'w-40 max-w-full',
        lg: 'w-48 max-w-full',
        xl: 'w-56 max-w-full',
        '2xl': 'w-64 max-w-full',
        '3xl': 'w-80 max-w-full',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'sm',
      rounded: 'md',
      width: 'auto',
    },
  },
);

export const tooltipArrowVariants = cva('z-50 size-2.5', {
  variants: {
    variant: {
      default: 'bg-overlay',
      subtle: 'bg-overlay',
      glass: 'bg-overlay',
      contrast: 'bg-foreground',
      floating: 'bg-overlay',
      minimal: 'bg-overlay',
      success: 'bg-success',
      destructive: 'bg-danger',
      info: 'bg-accent',
      warning: 'bg-warning',
      primary: 'bg-accent',
      secondary: 'bg-default',
      dark: 'bg-foreground',
    },
    rounded: {
      none: 'rounded-none',
      sm: 'rounded-[1px]',
      md: 'rounded-[2px]',
      lg: 'rounded-[3px]',
      xl: 'rounded-[4px]',
      full: 'rounded-full',
    },
  },
  defaultVariants: {
    variant: 'default',
    rounded: 'sm',
  },
});

export type TooltipVariant = NonNullable<
  Parameters<typeof tooltipVariants>[0]
>['variant'];
export type TooltipSize = NonNullable<
  Parameters<typeof tooltipVariants>[0]
>['size'];
export type TooltipRounded = NonNullable<
  Parameters<typeof tooltipVariants>[0]
>['rounded'];
export type TooltipWidth = NonNullable<
  Parameters<typeof tooltipVariants>[0]
>['width'];
