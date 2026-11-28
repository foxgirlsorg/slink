import { toggleButtonVariants } from '@heroui/styles/components/toggle-button';
import { toggleButtonGroupVariants } from '@heroui/styles/components/toggle-button-group';
import { cva } from 'class-variance-authority';

export const fractionPickerContainerTheme = cva(
  `${toggleButtonGroupVariants().base()} max-w-full`,
  {
    variants: {
      size: {
        sm: 'rounded-lg p-0.5',
        md: 'rounded-lg p-0.5',
        lg: 'rounded-xl p-1',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
);

export const fractionPickerInnerTheme = cva('flex max-w-full overflow-hidden', {
  variants: {
    size: {
      sm: 'rounded-md',
      md: 'rounded-md',
      lg: 'rounded-lg',
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

export const fractionPickerItemTheme = cva(
  'whitespace-nowrap rounded-md font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-focus disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        active: 'bg-default text-foreground',
        inactive: 'text-foreground-muted hover:text-foreground',
      },
      size: {
        sm: `${toggleButtonVariants({ variant: 'ghost', size: 'sm' })} px-2 py-0.5 text-xs`,
        md: `${toggleButtonVariants({ variant: 'ghost', size: 'sm' })} px-2.5 py-1 text-xs`,
        lg: `${toggleButtonVariants({ variant: 'ghost', size: 'md' })} px-3 py-1.5 text-sm`,
      },
    },
    defaultVariants: {
      variant: 'inactive',
      size: 'md',
    },
  },
);

export const fractionPickerLabelTheme = cva('font-medium', {
  variants: {
    size: {
      sm: 'text-xs',
      md: 'text-xs',
      lg: 'text-sm',
    },
  },
  defaultVariants: {
    size: 'md',
  },
});
