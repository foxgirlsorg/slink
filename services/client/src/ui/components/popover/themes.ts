import { popoverVariants } from '@heroui/styles/components/popover';
import { cva } from 'class-variance-authority';

const heroPopover = popoverVariants();

/**
 * Popover panel. HeroUI `popover` supplies the overlay surface, radius and
 * shadow. Padding and width come from `size`; the panel never exceeds the
 * viewport on a 320px phone.
 */
export const PopoverContentTheme = cva(
  [
    heroPopover.base(),
    'z-50 max-w-[calc(100vw-1.5rem)] break-words outline-none',
  ],
  {
    variants: {
      variant: {
        default: '',
        glass: 'bg-overlay',
        floating: '',
        minimal: '',
        modern: 'bg-overlay',
      },
      size: {
        none: '',
        xs: 'w-max p-2 max-w-xs',
        sm: 'w-max p-3 max-w-sm',
        md: 'w-max p-4 max-w-md',
        lg: 'w-max p-5 max-w-lg',
        xl: 'w-max p-6 max-w-xl',
        auto: 'w-max p-4',
      },
      rounded: {
        none: 'rounded-none',
        sm: 'rounded-sm',
        md: 'rounded-md',
        lg: 'rounded-lg',
        xl: 'rounded-xl',
        '2xl': 'rounded-2xl',
        full: 'rounded-full',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
      rounded: 'lg',
    },
  },
);

export const PopoverArrowTheme = cva('fill-current text-overlay', {
  variants: {
    variant: {
      default: '',
      glass: 'text-overlay',
      floating: '',
      minimal: '',
      modern: 'text-overlay',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export const PopoverTriggerTheme = cva(
  'inline-flex cursor-pointer items-center justify-center outline-none transition-all duration-200 focus-visible:ring-2 focus-visible:ring-focus/30',
  {
    variants: {
      variant: {
        default: '',
        button:
          'min-w-0 rounded-lg border border-border bg-background px-3 py-2 text-sm font-medium text-foreground hover:bg-default-hover',
        ghost:
          'rounded-md p-1 text-foreground-muted hover:bg-default-hover hover:text-foreground',
        minimal: 'hover:opacity-75',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);
