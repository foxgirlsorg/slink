import { cva } from 'class-variance-authority';

// Flat HeroUI-style surfaces: a tinted soft background, a matching border and
// the paired `*-soft-foreground` text. No gradients or colored shadows.
export const BannerTheme = cva(
  'flex flex-col gap-4 rounded-2xl border p-4 transition-colors duration-200',
  {
    variants: {
      variant: {
        default: 'border-border bg-surface text-surface-foreground',
        neutral: 'border-border bg-surface-secondary text-foreground',
        warning:
          'border-warning-border bg-warning-soft text-warning-soft-foreground',
        info: 'border-accent-border bg-accent-soft text-accent-soft-foreground',
        success:
          'border-success-border bg-success-soft text-success-soft-foreground',
        error:
          'border-danger-border bg-danger-soft text-danger-soft-foreground',
        purple: 'border-decor-violet/30 bg-decor-violet/10 text-decor-violet',
        violet: 'border-decor-violet/30 bg-decor-violet/10 text-decor-violet',
      },
    },
  },
);

export const BannerIconTheme = cva(
  'flex size-10 min-h-10 min-w-10 shrink-0 items-center justify-center rounded-xl',
  {
    variants: {
      variant: {
        default: 'bg-surface-secondary text-foreground',
        neutral: 'bg-surface-tertiary text-foreground-muted',
        warning: 'bg-warning text-warning-foreground',
        info: 'bg-accent text-accent-foreground',
        success: 'bg-success text-success-foreground',
        error: 'bg-danger text-danger-foreground',
        purple: 'bg-decor-violet text-on-decor-violet',
        violet: 'bg-decor-violet text-on-decor-violet',
      },
    },
  },
);

export const BannerIconColorTheme = cva('size-5 shrink-0', {
  variants: {
    variant: {
      default: 'text-foreground',
      neutral: 'text-foreground-muted',
      warning: 'text-warning-foreground',
      info: 'text-accent-foreground',
      success: 'text-success-foreground',
      error: 'text-danger-foreground',
      purple: 'text-on-decor-violet',
      violet: 'text-on-decor-violet',
    },
  },
});

export const BannerActionTheme = cva(
  'rounded-lg border transition-colors duration-200',
  {
    variants: {
      variant: {
        default:
          'border-accent-border bg-accent-soft text-accent-soft-foreground hover:bg-accent-soft-hover',
        neutral: 'border-border bg-default text-foreground hover:bg-default/80',
        warning:
          'border-warning-border bg-warning-soft text-warning-soft-foreground hover:bg-warning-soft-hover',
        info: 'border-accent-border bg-accent-soft text-accent-soft-foreground hover:bg-accent-soft-hover',
        success:
          'border-success-border bg-success-soft text-success-soft-foreground hover:bg-success-soft-hover',
        error:
          'border-danger-border bg-danger-soft text-danger-soft-foreground hover:bg-danger-soft-hover',
        purple:
          'border-decor-violet/40 bg-decor-violet/10 text-decor-violet hover:bg-decor-violet/20',
        violet:
          'border-decor-violet/40 bg-decor-violet/10 text-decor-violet hover:bg-decor-violet/20',
      },
    },
  },
);

export const BannerFooterTheme = cva('border-t pt-3', {
  variants: {
    variant: {
      default: 'border-border',
      neutral: 'border-border',
      warning: 'border-warning-border',
      info: 'border-accent-border',
      success: 'border-success-border',
      error: 'border-danger-border',
      purple: 'border-decor-violet/30',
      violet: 'border-decor-violet/30',
    },
  },
});

export const BannerFooterTextTheme = cva(
  'flex items-center justify-center gap-2 text-xs font-medium',
  {
    variants: {
      variant: {
        default: 'text-foreground-muted',
        neutral: 'text-foreground-muted',
        warning: 'text-warning-soft-foreground',
        info: 'text-accent-soft-foreground',
        success: 'text-success-soft-foreground',
        error: 'text-danger-soft-foreground',
        purple: 'text-decor-violet',
        violet: 'text-decor-violet',
      },
    },
  },
);
