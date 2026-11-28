import { cardVariants } from '@heroui/styles/components/card';
import { cva } from 'class-variance-authority';

// HeroUI card surface (`card` + `card--*`). Status variants use the HeroUI
// soft tokens; they carry meaning, so they stay tinted.
const surface = (variant: 'default' | 'secondary' | 'tertiary') =>
  cardVariants({ variant }).base();

export const CardTheme = cva(`${surface('default')} flex w-full flex-col`, {
  variants: {
    variant: {
      gray: `${surface('secondary')} border border-border text-foreground`,
      red: 'bg-danger-soft text-danger-soft-foreground border border-danger/30',
      yellow:
        'bg-warning-soft text-warning-soft-foreground border border-warning/30',
      green:
        'bg-success-soft text-success-soft-foreground border border-success/30',
      indigo:
        'bg-accent-soft text-accent-soft-foreground border border-primary/30',
      purple:
        'bg-accent-soft text-accent-soft-foreground border border-primary/30',
      pink: 'bg-danger-soft text-danger-soft-foreground border border-danger/30',
      blue: 'bg-accent-soft text-accent-soft-foreground border border-primary/30',
      light: `${surface('default')} border border-border text-foreground`,
      dark: `${surface('secondary')} border border-border text-foreground`,
      default: `${surface('default')} border border-border text-foreground`,
      enhanced: `${surface('default')} border border-border text-foreground`,
      dropdown: `${surface('default')} border border-border text-foreground`,
      navbar: `${surface('default')} border border-border text-foreground`,
      navbarUl: `${surface('secondary')} border border-border text-foreground`,
      form: `${surface('default')} border border-border text-foreground`,
      primary: `${surface('default')} border border-primary/40 text-foreground`,
      orange:
        'bg-warning-soft text-warning-soft-foreground border border-warning/30',
      none: '',
    },
    size: {
      xs: 'p-2 max-w-xs',
      sm: 'p-4 max-w-sm',
      md: 'p-4 sm:p-5 max-w-xl',
      lg: 'p-4 sm:p-6 max-w-2xl',
      xl: 'p-4 sm:p-8 max-w-(--breakpoint-xl)',
      full: 'p-4 sm:p-5 max-w-full',
    },
    rounded: {
      none: 'rounded-none',
      sm: 'rounded-sm',
      md: 'rounded-md',
      lg: 'rounded-lg',
      xl: 'rounded-xl',
      full: 'rounded-full',
    },
    shadow: {
      none: 'shadow-none',
      sm: 'shadow-xs',
      md: 'shadow-surface',
      lg: 'shadow-lg',
      xl: 'shadow-xl',
      '2xl': 'shadow-2xl',
      inner: 'shadow-inner',
    },
  },
});
