import { buttonVariants } from '@heroui/styles/components/button';
import { cva } from 'class-variance-authority';

// HeroUI ghost icon button. The variants only change the border and fill.
const iconButton = buttonVariants({ variant: 'ghost', isIconOnly: true });

export const ModeSwitchTheme = cva(
  `${iconButton} group relative inline-flex cursor-pointer items-center justify-center rounded-full`,
  {
    variants: {
      variant: {
        default:
          'border border-border bg-surface text-foreground-muted hover:bg-default hover:text-foreground',
        minimal:
          'bg-transparent text-foreground-muted hover:bg-default hover:text-foreground',
        glass:
          'border border-border bg-surface/80 text-foreground-soft hover:bg-default hover:text-foreground',
        floating:
          'border border-border bg-surface text-foreground-muted shadow-surface hover:text-foreground',
        pill: 'bg-default text-foreground-muted hover:bg-default-hover hover:text-foreground',
      },
      size: {
        sm: 'h-8 w-8',
        md: 'h-9 w-9',
        lg: 'h-10 w-10',
        xl: 'h-12 w-12',
      },
      animation: {
        none: '',
        subtle: 'motion-safe:hover:scale-105 motion-safe:active:scale-95',
        bounce: 'motion-safe:hover:rotate-12',
        smooth:
          'motion-safe:hover:scale-[1.02] motion-safe:active:scale-[0.98]',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
      animation: 'subtle',
    },
  },
);

export const ModeSwitchIcon = cva(
  'shrink-0 transition-transform duration-300 ease-out',
  {
    variants: {
      variant: {
        default: 'size-4',
        minimal: 'size-4',
        glass: 'size-4',
        floating: 'size-4',
        pill: 'size-4',
      },
      size: {
        sm: 'size-3.5',
        md: 'size-4',
        lg: 'size-5',
        xl: 'size-6',
      },
      animation: {
        none: '',
        subtle: 'group-hover:scale-110',
        bounce: 'group-hover:scale-110 group-active:scale-90',
        smooth: 'group-hover:scale-[1.02]',
        rotate: 'group-hover:rotate-180',
        scale: 'group-hover:scale-110',
        pulse: 'group-hover:animate-pulse',
        spin: 'group-hover:animate-spin',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
      animation: 'rotate',
    },
  },
);

export const ModeSwitchContainer = cva(
  'relative inline-flex max-w-full items-center',
  {
    variants: {
      tooltip: {
        true: 'group/tooltip',
        false: '',
      },
    },
    defaultVariants: {
      tooltip: false,
    },
  },
);

export const ModeSwitchTooltip = cva(
  'pointer-events-none absolute bottom-full left-1/2 z-50 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md border border-border bg-overlay px-2 py-1 text-xs font-medium text-overlay-foreground opacity-0 shadow-overlay transition-opacity duration-200 group-hover/tooltip:opacity-100',
);
