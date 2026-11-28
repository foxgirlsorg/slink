import { chipVariants } from '@heroui/styles/components/chip';
import { cva } from 'class-variance-authority';

type ChipColor = 'default' | 'accent' | 'success' | 'warning' | 'danger';
type ChipLook = 'soft' | 'primary' | 'tertiary';

// HeroUI chip recipe: soft tinted fill (default), solid (primary), or plain (tertiary).
// Legacy color names are kept as variant keys and map onto HeroUI chip colors.
const chip = (color: ChipColor, look: ChipLook = 'soft') =>
  chipVariants({ color, variant: look }).base();

export const BadgeTheme = cva(
  'inline-flex items-center justify-center rounded-full font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus/50',
  {
    variants: {
      variant: {
        default: chip('default'),
        blue: chip('accent'),
        emerald: chip('success'),
        slate: chip('default'),
        purple: chip('accent'),
        amber: chip('warning'),
        orange: chip('warning'),
        red: chip('danger'),
        success: chip('success'),
        destructive: chip('danger'),
        warning: chip('warning'),
        info: chip('accent'),
        indigo: chip('accent'),
        pink: chip('accent'),
        neutral: chip('default'),
        gradient: chip('accent', 'primary'),
        neon: chip('accent'),
        minimal: chip('default', 'tertiary'),
        glass: chip('default', 'tertiary'),
      },
      size: {
        xs: 'px-1.5 py-0.5 text-[10px]',
        sm: 'px-2 py-0.5 text-xs',
        md: 'px-3 py-1 text-sm',
        lg: 'px-3.5 py-1.5 text-sm',
      },
      outline: {
        true: 'bg-transparent',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
    },
  },
);
