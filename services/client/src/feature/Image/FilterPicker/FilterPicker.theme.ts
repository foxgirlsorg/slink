import { cva } from 'class-variance-authority';

export const filterTileTheme = cva(
  'flex flex-col items-center gap-1.5 rounded-lg p-1.5 transition-all duration-150',
  {
    variants: {
      selected: {
        true: 'ring-2 ring-focus bg-accent-soft',
        false: 'hover:bg-default hover:scale-105',
      },
    },
    defaultVariants: {
      selected: false,
    },
  },
);

export const filterLabelTheme = cva('w-16 truncate text-center text-xs', {
  variants: {
    selected: {
      true: 'text-accent-soft-foreground font-medium',
      false: 'text-foreground-muted',
    },
  },
  defaultVariants: {
    selected: false,
  },
});
