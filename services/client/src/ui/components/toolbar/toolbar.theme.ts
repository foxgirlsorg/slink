import { tv } from 'tailwind-variants';
import type { VariantProps } from 'tailwind-variants';

// Dark (scrim) tone, following HeroUI's toolbar look: a compact rounded group of
// icon buttons with a soft hover fill and a visible focus ring.

export const toolbarVariants = tv({
  base: 'inline-flex h-8 max-w-full items-stretch overflow-hidden rounded-full',
  variants: {
    tone: {
      dark: 'bg-on-surface-inverse/8',
    },
  },
  defaultVariants: {
    tone: 'dark',
  },
});

export const toolbarSeparatorVariants = tv({
  base: 'h-[18px] w-px shrink-0 self-center bg-separator',
  variants: {
    tone: {
      dark: 'bg-on-surface-inverse/8',
    },
  },
  defaultVariants: {
    tone: 'dark',
  },
});

export const toolbarGroupVariants = tv({
  base: 'inline-flex max-w-full select-none items-stretch',
  variants: {
    surface: {
      toolbar: 'h-full',
      floating: 'h-7 overflow-hidden rounded-full bg-scrim/60',
    },
  },
  defaultVariants: {
    surface: 'floating',
  },
});

export const toolbarButtonVariants = tv({
  base: 'relative inline-flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap select-none outline-none transition-colors duration-200 disabled:pointer-events-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-focus [&>svg]:shrink-0',
  variants: {
    shape: {
      segment: 'h-full w-9 rounded-none',
      pill: 'h-7 rounded-full px-2.5',
    },
    surface: {
      toolbar: '',
      floating: '',
    },
    tone: {
      dark: '',
    },
    active: {
      true: '',
      false: '',
    },
    loading: {
      true: 'pointer-events-none opacity-70',
      false: '',
    },
  },
  compoundVariants: [
    {
      shape: 'segment',
      surface: 'toolbar',
      tone: 'dark',
      class:
        'text-on-surface-inverse/70 hover:bg-on-surface-inverse/12 hover:text-on-surface-inverse',
    },
    {
      shape: 'segment',
      surface: 'floating',
      tone: 'dark',
      class:
        'text-on-surface-inverse/80 hover:bg-on-surface-inverse/18 hover:text-on-surface-inverse',
    },
    {
      shape: 'pill',
      tone: 'dark',
      class: 'bg-scrim/60 hover:bg-scrim-raised/70',
    },
    {
      active: true,
      tone: 'dark',
      class: 'bg-accent-soft text-accent-soft-foreground',
    },
  ],
  defaultVariants: {
    shape: 'segment',
    surface: 'toolbar',
    tone: 'dark',
    active: false,
    loading: false,
  },
});

export const toolbarTierVariants = tv({
  slots: {
    full: '@max-[20rem]:hidden',
    compact: '@[20rem]:hidden',
  },
});

export type ToolbarButtonShape = NonNullable<
  VariantProps<typeof toolbarButtonVariants>['shape']
>;
