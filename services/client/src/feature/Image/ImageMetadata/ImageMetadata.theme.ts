import { cva } from 'class-variance-authority';

export const metadataContainerTheme = cva(
  'flex min-w-0 flex-wrap items-center tabular-nums text-xs text-foreground-subtle [&>*]:whitespace-nowrap',
  {
    variants: {
      gap: {
        sm: 'gap-x-2.5 gap-y-1',
        md: 'gap-x-3 gap-y-1',
      },
    },
    defaultVariants: {
      gap: 'sm',
    },
  },
);
