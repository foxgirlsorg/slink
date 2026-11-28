import { buttonVariants } from '@heroui/styles/components/button';
import { tv } from 'tailwind-variants';

export type DownloadButtonSize = 'sm' | 'md' | 'lg';
export type DownloadButtonVariant =
  'default' | 'subtle' | 'overlay' | 'toolbar';

interface DownloadButtonThemeProps {
  size?: DownloadButtonSize;
  variant?: DownloadButtonVariant;
  loading?: boolean;
}

// Default and overlay downloads are real HeroUI ghost buttons (icon only).
// Subtle downloads are HeroUI tertiary buttons. The toolbar variant is
// rendered by the shared Toolbar.Button and does not use this recipe.
export const downloadButtonTheme = ({
  size = 'md',
  variant = 'default',
  loading = false,
}: DownloadButtonThemeProps = {}): string =>
  [
    variant === 'subtle'
      ? buttonVariants({ variant: 'tertiary', size })
      : buttonVariants({ variant: 'ghost', size, isIconOnly: true }),
    variant === 'overlay' && 'text-on-surface-inverse hover:bg-scrim/70',
    'group/download select-none',
    loading ? 'pointer-events-none opacity-70' : 'cursor-pointer',
  ]
    .filter(Boolean)
    .join(' ');

export const downloadIconTheme = tv({
  base: 'shrink-0 transition-transform duration-200 group-hover/download:scale-110',
  variants: {
    size: {
      sm: 'h-4 w-4',
      md: 'h-5 w-5',
      lg: 'h-6 w-6',
    },
    variant: {
      default: '',
      subtle: '',
      overlay: '',
      toolbar: 'h-4 w-4',
    },
    loading: {
      true: '',
      false: '',
    },
  },
  defaultVariants: {
    size: 'md',
    variant: 'default',
    loading: false,
  },
});
