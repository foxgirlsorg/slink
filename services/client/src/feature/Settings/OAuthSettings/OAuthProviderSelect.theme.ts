import { cva } from 'class-variance-authority';

export const providerSelectTileTheme = cva(
  'group relative flex min-w-0 flex-col items-center gap-3 rounded-2xl border border-border bg-card p-4 transition-shadow duration-200 cursor-pointer shadow-surface sm:p-6',
  {
    variants: {
      intent: {
        provider:
          'border-border/60 hover:border-border-strong dark:hover:border-border hover:shadow-md focus-visible:ring-2 focus-visible:ring-ring/50',
        custom:
          'justify-center border-dashed border-border-strong/60 dark:border-border/40 hover:border-foreground-subtle dark:hover:border-border hover:shadow-md focus-visible:ring-2 focus-visible:ring-ring/50',
      },
    },
    defaultVariants: {
      intent: 'provider',
    },
  },
);

export const providerSelectIconTheme = cva(
  'flex items-center justify-center w-12 h-12 rounded-xl bg-muted transition-transform duration-300 group-hover:scale-110',
);
