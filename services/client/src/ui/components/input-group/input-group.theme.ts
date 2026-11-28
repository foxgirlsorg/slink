import { inputGroupVariants } from '@heroui/styles/components/input-group';
import { cva } from 'class-variance-authority';

const group = (variant: 'primary' | 'secondary', fullWidth = false) =>
  inputGroupVariants({ variant, fullWidth }).base();

// Shell of an input group (field surface, border, focus ring). Maps the legacy
// variants onto HeroUI's input-group variants: default -> primary field,
// success -> secondary (muted) field with a success border.
export const InputGroupShell = cva(
  // Focus ring on the whole shell, for inputs that do not carry HeroUI's data-slot.
  'focus-within:ring-[3px] focus-within:ring-focus/20 w-full items-center',
  {
    variants: {
      variant: {
        default: group('primary'),
        success: `${group('secondary')} border-success/60 focus-within:border-success`,
      },
      size: {
        sm: 'max-w-xs text-xs',
        md: 'max-w-md text-sm',
        lg: 'max-w-lg text-base',
      },
      fluid: {
        true: 'w-full max-w-none',
        false: '',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
      fluid: false,
    },
  },
);

// Text field inside an input group. HeroUI's input-group__input is already
// borderless and transparent, so only the size and font adjustments remain.
export const InputGroupField = cva(
  `${inputGroupVariants().input()} min-w-0 placeholder:text-field-placeholder`,
  {
    variants: {
      variant: {
        default: 'text-field-foreground',
        success: 'text-success-foreground',
      },
      size: {
        sm: 'px-3 py-2 text-xs',
        md: 'px-3 py-2 text-sm',
        lg: 'px-4 py-3 text-base',
      },
      mono: {
        true: 'font-mono',
        false: '',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
      mono: false,
    },
  },
);
