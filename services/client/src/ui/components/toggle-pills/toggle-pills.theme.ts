import { toggleButtonVariants } from '@heroui/styles/components/toggle-button';
import { cva } from 'class-variance-authority';

export const togglePillsTheme = cva('inline-flex flex-wrap gap-2');

// HeroUI toggle-button (ghost) recipe. Selection is driven by `data-selected`,
// which the HeroUI CSS styles with the accent-soft tokens. The utilities only
// make the pill compact and fully rounded.
export const togglePillsItemTheme = cva(
  `${toggleButtonVariants({ variant: 'ghost', size: 'md' })} h-auto cursor-pointer whitespace-nowrap rounded-full border border-border font-medium data-[selected=true]:border-transparent`,
  {
    variants: {
      size: {
        sm: 'gap-1 px-2 py-0.5 text-[11px]',
        md: 'gap-1 px-2.5 py-1 text-xs',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
);

export const togglePillsIconTheme = cva('shrink-0', {
  variants: {
    size: {
      sm: 'w-2.5 h-2.5',
      md: 'w-3 h-3',
    },
  },
  defaultVariants: {
    size: 'md',
  },
});
