import { popoverVariants } from '@heroui/styles/components/popover';
import { cva } from 'class-variance-authority';
import type { VariantProps } from 'class-variance-authority';

const heroPopover = popoverVariants();

/**
 * Hover card panel. HeroUI `popover` supplies the overlay surface, radius and
 * shadow. Width is capped to the viewport so it never overflows a 320px phone.
 */
export const hoverCardVariants = cva(
  [
    heroPopover.base(),
    'z-50 max-w-[calc(100vw-1.5rem)] break-words outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2',
  ],
  {
    variants: {
      variant: {
        default: 'bg-overlay text-overlay-foreground',
        dark: 'bg-foreground text-background',
        glass: 'bg-overlay text-overlay-foreground',
      },
      size: {
        sm: 'p-3',
        md: 'p-4',
        lg: 'p-5',
      },
      rounded: {
        md: 'rounded-md',
        lg: 'rounded-lg',
        xl: 'rounded-xl',
      },
      width: {
        auto: 'w-auto',
        sm: 'w-64 max-w-[calc(100vw-1.5rem)]',
        md: 'w-72 max-w-[calc(100vw-1.5rem)]',
        lg: 'w-80 max-w-[calc(100vw-1.5rem)]',
        xl: 'w-96 max-w-[calc(100vw-1.5rem)]',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
      rounded: 'md',
      width: 'sm',
    },
  },
);

export type HoverCardVariantProps = VariantProps<typeof hoverCardVariants>;
export type HoverCardVariant = NonNullable<HoverCardVariantProps['variant']>;
export type HoverCardSize = NonNullable<HoverCardVariantProps['size']>;
export type HoverCardRounded = NonNullable<HoverCardVariantProps['rounded']>;
export type HoverCardWidth = NonNullable<HoverCardVariantProps['width']>;
