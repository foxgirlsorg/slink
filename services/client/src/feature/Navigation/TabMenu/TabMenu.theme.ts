import { cva } from 'class-variance-authority';

export const TabMenuTheme = cva(
  'relative flex max-w-full gap-1 overflow-x-auto rounded-xl bg-surface-secondary p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
  {
    variants: {
      variant: {
        default: '',
        minimal: 'gap-0 rounded-none bg-transparent p-0',
        pills: 'gap-2 bg-transparent p-0',
        underline:
          'gap-0 rounded-none border-b border-border bg-transparent p-0',
      },
      size: {
        xs: 'text-xs min-h-8',
        sm: 'text-sm min-h-9',
        md: 'text-base min-h-10',
        lg: 'text-lg min-h-12',
      },
      orientation: {
        horizontal: 'flex-row',
        vertical: 'flex-col',
      },
      rounded: {
        none: 'rounded-none',
        sm: 'rounded-lg',
        md: 'rounded-xl',
        lg: 'rounded-2xl',
        full: 'rounded-full',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'sm',
      orientation: 'horizontal',
      rounded: 'md',
    },
  },
);

export const TabMenuItemTheme = cva(
  'relative z-10 flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-200 ease-out cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
  {
    variants: {
      variant: {
        default: '',
        minimal: 'rounded-none px-3',
        pills: 'rounded-full',
        underline: 'rounded-none border-b-2 border-transparent px-3 pb-3',
      },
      active: {
        true: 'text-foreground font-semibold',
        false: 'text-foreground-muted hover:text-foreground',
      },
    },
    compoundVariants: [
      {
        variant: 'underline',
        active: true,
        class: 'border-primary',
      },
      {
        variant: 'pills',
        active: true,
        class: 'bg-accent-soft text-accent-soft-foreground',
      },
      {
        variant: 'pills',
        active: false,
        class: 'bg-default hover:bg-default/80',
      },
    ],
    defaultVariants: {
      variant: 'default',
      active: false,
    },
  },
);
