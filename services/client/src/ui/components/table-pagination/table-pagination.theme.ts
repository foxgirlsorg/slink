import { tv } from 'tailwind-variants';

// Built on HeroUI's pagination recipe (`pagination__*` classes from @heroui/styles).
// Export names are kept so existing imports keep working.

export const tablePaginationContainerTheme = tv({
  base: 'pagination__content max-w-full flex-wrap',
  variants: {
    variant: {
      default: '',
      neutral: 'rounded-xl bg-surface-secondary px-1 py-0.5',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export const tablePaginationPageInputTheme = tv({
  base: 'h-8 w-12 rounded-lg border border-border bg-surface text-center text-sm tabular-nums text-foreground outline-none transition-colors hover:border-border-strong focus-visible:ring-2 focus-visible:ring-focus',
  variants: {
    variant: {
      default: '',
      neutral: 'bg-surface',
    },
    status: {
      default: '',
      error: 'border-danger text-danger placeholder:text-danger/70',
    },
  },
  defaultVariants: {
    variant: 'default',
    status: 'default',
  },
});

export const tablePaginationPageButtonTheme = tv({
  base: 'pagination__link w-auto min-w-8 px-2 tabular-nums',
  variants: {
    variant: {
      default: '',
      neutral: '',
    },
    status: {
      interactive: 'cursor-pointer',
      static: 'cursor-default text-foreground disabled:opacity-100',
    },
  },
  defaultVariants: {
    variant: 'default',
    status: 'static',
  },
});

export type TablePaginationVariant = 'default' | 'neutral';
