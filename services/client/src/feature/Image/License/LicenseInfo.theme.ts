import { cva } from 'class-variance-authority';

export const licenseInfoContainerTheme = cva(
  'inline-flex items-center transition-colors duration-300',
  {
    variants: {
      variant: {
        overlay:
          'gap-1.5 rounded-full border border-border bg-surface px-2.5 py-1 shadow-surface',
        badge: 'gap-1.5 px-2 py-1 rounded-lg bg-default hover:bg-default/80',
        inline: 'gap-2',
        text: '',
      },
    },
    defaultVariants: {
      variant: 'overlay',
    },
  },
);

export const licenseInfoIconTheme = cva('shrink-0', {
  variants: {
    variant: {
      overlay: 'h-3 w-3 text-foreground-soft',
      badge: '',
      inline: 'text-foreground-muted mt-0.5',
      text: '',
    },
    size: {
      sm: 'w-3 h-3',
      md: 'w-4 h-4',
      lg: 'w-5 h-5',
    },
  },
  compoundVariants: [
    {
      variant: 'overlay',
      class: 'w-3 h-3',
    },
  ],
  defaultVariants: {
    variant: 'overlay',
    size: 'md',
  },
});

export const licenseInfoLabelTheme = cva('font-medium', {
  variants: {
    variant: {
      overlay: 'text-[11px] text-foreground-soft',
      badge: '',
      inline: 'text-foreground',
      text: '',
    },
    size: {
      sm: 'text-xs',
      md: 'text-sm',
      lg: 'text-base',
    },
  },
  compoundVariants: [
    {
      variant: 'overlay',
      class: 'text-[11px]',
    },
  ],
  defaultVariants: {
    variant: 'overlay',
    size: 'md',
  },
});

export const licenseInfoPopoverTheme = cva('rounded-xl shadow-overlay', {
  variants: {
    variant: {
      overlay: '',
      badge: 'w-80 max-w-full p-4 bg-overlay border border-border',
      inline: 'w-80 max-w-full p-4 bg-input border border-border',
      text: '',
    },
  },
  defaultVariants: {
    variant: 'overlay',
  },
});

export type LicenseInfoVariant = 'overlay' | 'badge' | 'inline' | 'text';
export type LicenseInfoSize = 'sm' | 'md' | 'lg';
