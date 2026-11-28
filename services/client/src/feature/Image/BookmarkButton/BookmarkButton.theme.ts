import { buttonVariants } from '@heroui/styles/components/button';
import { tv } from 'tailwind-variants';

export type BookmarkButtonSize = 'sm' | 'md' | 'lg';
export type BookmarkButtonVariant =
  'default' | 'subtle' | 'overlay' | 'toolbar';

interface BookmarkButtonThemeProps {
  size?: BookmarkButtonSize;
  variant?: BookmarkButtonVariant;
  active?: boolean;
  loading?: boolean;
}

// Default and subtle bookmarks are HeroUI ghost buttons. Overlay bookmarks sit
// on image cards, so they use light text over the scrim. The toolbar variant is
// rendered by the shared Toolbar.Button (see bookmarkTriggerTheme).
export const bookmarkButtonTheme = ({
  size = 'md',
  variant = 'default',
  loading = false,
}: BookmarkButtonThemeProps = {}): string =>
  [
    buttonVariants({ variant: 'ghost', size }),
    variant === 'overlay' && 'text-on-surface-inverse hover:bg-scrim/70',
    'group/bookmark select-none gap-1.5',
    loading ? 'pointer-events-none opacity-70' : 'cursor-pointer',
  ]
    .filter(Boolean)
    .join(' ');

export const bookmarkTriggerTheme = tv({
  base: 'group/bookmark',
  variants: {
    size: {
      sm: 'gap-1',
      md: 'gap-1.5',
      lg: 'gap-2',
    },
    variant: {
      default: '',
      subtle: '',
      overlay: 'min-w-7',
      toolbar: '',
    },
  },
  defaultVariants: {
    size: 'md',
    variant: 'default',
  },
});

export const bookmarkIconTheme = tv({
  base: 'shrink-0 transition-transform duration-200 group-hover/bookmark:scale-110',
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
    active: {
      true: '',
      false: '',
    },
    loading: {
      true: '',
      false: '',
    },
  },
  compoundVariants: [
    {
      variant: ['default', 'subtle'],
      active: true,
      class: 'text-primary',
    },
    {
      variant: ['default', 'subtle'],
      active: false,
      class: 'text-foreground-muted group-hover/bookmark:text-primary',
    },
    {
      variant: 'overlay',
      active: true,
      class: 'text-on-surface-inverse',
    },
    {
      variant: 'overlay',
      active: false,
      class:
        'text-on-surface-inverse/80 group-hover/bookmark:text-on-surface-inverse',
    },
  ],
  defaultVariants: {
    size: 'md',
    variant: 'default',
    active: false,
    loading: false,
  },
});

export const bookmarkCountTheme = tv({
  base: 'font-medium tabular-nums leading-none transition-colors duration-200',
  variants: {
    size: {
      sm: 'text-xs',
      md: 'text-sm',
      lg: 'text-sm',
    },
    variant: {
      default: '',
      subtle: '',
      overlay: '',
      toolbar: '',
    },
    active: {
      true: '',
      false: '',
    },
  },
  compoundVariants: [
    {
      variant: ['default', 'subtle'],
      active: true,
      class: 'text-primary',
    },
    {
      variant: ['default', 'subtle'],
      active: false,
      class: 'text-foreground-muted',
    },
    {
      variant: 'overlay',
      active: true,
      class: 'text-on-surface-inverse',
    },
    {
      variant: 'overlay',
      active: false,
      class: 'text-on-surface-inverse/80',
    },
  ],
  defaultVariants: {
    size: 'md',
    variant: 'default',
    active: false,
  },
});
