import { toggleButtonVariants } from '@heroui/styles/components/toggle-button';
import { toggleButtonGroupVariants } from '@heroui/styles/components/toggle-button-group';
import { tv } from 'tailwind-variants';

// HeroUI toggle buttons render their selected state from `data-selected="true"`
// (accent-soft fill), so the segmented control needs no custom indicator.
const groupBase = toggleButtonGroupVariants({ orientation: 'horizontal' });
const stepBase = toggleButtonVariants({ variant: 'ghost', isIconOnly: true });

export const viewModeSliderTheme = tv({
  slots: {
    root: 'inline-flex max-w-full shrink-0 select-none',
    track: `${groupBase} inline-flex items-center gap-0.5 border border-border bg-surface-secondary p-0.5`,
    step: `${stepBase} shrink-0 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50`,
    icon: 'shrink-0',
    label: 'hidden whitespace-nowrap sm:inline',
    disabled: 'pointer-events-none opacity-60',
  },
  variants: {
    // Track heights are border-box: outer = step + 2px padding each side (p-0.5)
    // + 1px border each side. The default (md) track is h-9 (36px) so it lines up
    // with the 36px search field and other toolbar controls.
    size: {
      sm: {
        track: 'h-7',
        step: 'h-5.5 w-5.5',
        icon: 'size-3.5',
      },
      md: {
        track: 'h-9',
        step: 'h-7.5 w-7.5',
        icon: 'size-4',
      },
      lg: {
        track: 'h-10',
        step: 'h-8.5 w-8.5',
        icon: 'size-4.5',
      },
      xl: {
        track: 'h-11',
        step: 'h-9.5 w-9.5',
        icon: 'size-5',
        label: 'text-sm font-medium',
      },
    },
    rounded: {
      md: {
        track: 'rounded-md',
        step: 'rounded-sm',
      },
      lg: {
        track: 'rounded-lg',
        step: 'rounded-md',
      },
      pill: {
        track: 'rounded-full',
        step: 'rounded-full',
      },
    },
    labelMode: {
      none: {},
      active: {
        step: 'gap-1.5 sm:data-[selected=true]:w-auto sm:data-[selected=true]:px-3',
      },
    },
  },
  defaultVariants: {
    size: 'md',
    rounded: 'lg',
    labelMode: 'none',
  },
});
