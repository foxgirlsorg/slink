import { toggleButtonVariants } from '@heroui/styles/components/toggle-button';
import { toggleButtonGroupVariants } from '@heroui/styles/components/toggle-button-group';
import { cva } from 'class-variance-authority';

// Root: HeroUI toggle button group. Selection is driven by `data-selected`
// on each item, which the HeroUI toggle-button CSS keys on.
export const toggleGroupTheme = cva('', {
  variants: {
    size: {
      sm: '',
      md: '',
      lg: '',
    },
    orientation: {
      horizontal: toggleButtonGroupVariants({
        orientation: 'horizontal',
      }).base(),
      vertical: toggleButtonGroupVariants({ orientation: 'vertical' }).base(),
    },
    rounded: {
      none: 'rounded-none',
      sm: 'rounded-sm',
      md: 'rounded-md',
      lg: 'rounded-lg',
      xl: 'rounded-xl',
      full: 'rounded-full',
    },
  },
  defaultVariants: {
    size: 'md',
    orientation: 'horizontal',
    rounded: 'lg',
  },
});

// Clips the attached items to the group radius.
export const toggleGroupInnerTheme = cva('flex overflow-hidden', {
  variants: {
    orientation: {
      horizontal: 'flex-row',
      vertical: 'flex-col',
    },
    rounded: {
      none: 'rounded-none',
      sm: 'rounded-sm',
      md: 'rounded-md',
      lg: 'rounded-lg',
      xl: 'rounded-xl',
      full: 'rounded-full',
    },
  },
  defaultVariants: {
    orientation: 'horizontal',
    rounded: 'md',
  },
});

export const toggleGroupItemTheme = cva('', {
  variants: {
    // Selected/unselected colors come from HeroUI via data-selected.
    variant: {
      active: '',
      inactive: '',
    },
    size: {
      sm: toggleButtonVariants({ size: 'sm', variant: 'default' }),
      md: toggleButtonVariants({ size: 'md', variant: 'default' }),
      lg: toggleButtonVariants({ size: 'lg', variant: 'default' }),
    },
    orientation: {
      horizontal: '',
      vertical: 'w-full',
    },
  },
  defaultVariants: {
    variant: 'inactive',
    size: 'md',
    orientation: 'horizontal',
  },
});

export const toggleGroupIconTheme = cva('shrink-0', {
  variants: {
    size: {
      sm: '',
      md: '',
      lg: '',
    },
    hasLabel: {
      true: '',
      false: '',
    },
  },
  compoundVariants: [
    {
      size: 'sm',
      hasLabel: true,
      className: 'mr-1',
    },
    {
      size: 'md',
      hasLabel: true,
      className: 'mr-1',
    },
    {
      size: 'lg',
      hasLabel: true,
      className: 'mr-1.5',
    },
  ],
  defaultVariants: {
    size: 'md',
    hasLabel: false,
  },
});
