import { listboxItemVariants } from '@heroui/styles/components/list-box-item';
import { tv } from 'tailwind-variants';

export type PickerVariant = 'popover' | 'panel' | 'glass';
export type PickerColor = 'blue' | 'indigo';

// `color` is kept for API compatibility. HeroUI has a single brand accent, so every color uses it.
const brandSelected = 'bg-accent-soft text-accent-soft-foreground';

export const pickerContainerTheme = tv({
  base: '',
  variants: {
    variant: {
      popover: 'w-64 max-w-full',
      panel: '',
      glass: 'w-64 max-w-full',
    },
  },
  defaultVariants: {
    variant: 'popover',
  },
});

export const pickerHeaderTheme = tv({
  base: 'border-border flex shrink-0 items-center justify-between gap-2 border-b px-3 py-2',
});

export const pickerHeaderTitleTheme = tv({
  base: 'text-foreground min-w-0 truncate text-[13px] font-medium',
});

export const pickerHeaderCloseTheme = tv({
  base: 'text-foreground-muted hover:bg-default hover:text-foreground focus-visible:ring-focus inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-md transition-colors focus:outline-none focus-visible:ring-2',
});

export const pickerListTheme = tv({
  base: '',
  variants: {
    variant: {
      popover: 'space-y-0.5 px-1.5 py-2',
      panel: 'space-y-1',
      glass: 'space-y-0.5 px-1.5 py-1.5',
    },
  },
  defaultVariants: {
    variant: 'popover',
  },
});

export const pickerItemTheme = tv({
  base: [
    listboxItemVariants({ variant: 'default' }).item(),
    'group w-full cursor-pointer text-left outline-none transition-colors duration-150 select-none disabled:cursor-not-allowed disabled:opacity-50',
  ],
  variants: {
    variant: {
      popover: 'gap-2.5 rounded-lg px-2.5 py-2',
      panel: 'gap-3 rounded-lg px-3 py-2.5',
      glass: 'gap-2.5 rounded-lg px-2.5 py-2',
    },
    color: {
      blue: '',
      indigo: '',
    },
    selected: {
      true: brandSelected,
      false: 'hover:bg-default',
    },
    highlighted: {
      true: 'bg-default',
      false: '',
    },
  },
  defaultVariants: {
    variant: 'popover',
    color: 'blue',
    selected: false,
    highlighted: false,
  },
});

export const pickerCheckboxTheme = tv({
  base: 'flex shrink-0 items-center justify-center border transition-colors duration-150',
  variants: {
    variant: {
      popover: 'size-[18px] rounded-full',
      panel: 'size-5 rounded-md',
      glass: 'size-[18px] rounded-full',
    },
    color: {
      blue: '',
      indigo: '',
    },
    selected: {
      true: 'border-primary bg-primary text-accent-foreground',
      false: 'border-border-strong group-hover:border-ring',
    },
  },
  defaultVariants: {
    variant: 'popover',
    color: 'blue',
    selected: false,
  },
});

export const pickerCheckIconTheme = tv({
  base: 'text-accent-foreground',
  variants: {
    variant: {
      popover: 'size-2.5',
      panel: 'size-3',
      glass: 'size-2.5',
    },
  },
  defaultVariants: {
    variant: 'popover',
  },
});

export const pickerNameTheme = tv({
  base: 'min-w-0 truncate transition-colors duration-150',
  variants: {
    variant: {
      popover: 'text-sm font-medium',
      panel: 'text-sm font-medium',
      glass: 'text-[13px] font-medium',
    },
    color: {
      blue: '',
      indigo: '',
    },
    selected: {
      true: 'text-accent-soft-foreground',
      false: 'text-foreground-soft',
    },
  },
  defaultVariants: {
    variant: 'popover',
    color: 'blue',
    selected: false,
  },
});

export const pickerSubtextTheme = tv({
  base: 'min-w-0 truncate transition-colors duration-150',
  variants: {
    variant: {
      popover: 'text-xs',
      panel: 'text-xs',
      glass: 'text-[11px]',
    },
    color: {
      blue: '',
      indigo: '',
    },
    selected: {
      true: 'text-accent-soft-foreground/80',
      false: 'text-foreground-subtle',
    },
  },
  defaultVariants: {
    variant: 'popover',
    color: 'blue',
    selected: false,
  },
});

export const pickerCreateFooterTheme = tv({
  base: 'flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-sm transition-colors',
  variants: {
    color: {
      blue: '',
      indigo: '',
    },
    highlighted: {
      true: brandSelected,
      false:
        'text-foreground-muted hover:bg-default hover:text-foreground-soft',
    },
  },
  defaultVariants: {
    color: 'blue',
    highlighted: false,
  },
});

export const pickerCreateRowTheme = tv({
  base: [
    listboxItemVariants({ variant: 'default' }).item(),
    'group w-full cursor-pointer text-left outline-none transition-colors duration-150 select-none disabled:cursor-not-allowed disabled:opacity-60',
  ],
  variants: {
    variant: {
      popover: 'gap-2.5 rounded-lg px-2.5 py-2',
      panel: 'gap-3 rounded-lg px-3 py-2.5',
      glass: 'gap-2.5 rounded-lg px-2.5 py-2',
    },
    color: {
      blue: 'text-accent-soft-foreground hover:bg-accent-soft',
      indigo: 'text-accent-soft-foreground hover:bg-accent-soft',
    },
  },
  defaultVariants: {
    variant: 'popover',
    color: 'blue',
  },
});
