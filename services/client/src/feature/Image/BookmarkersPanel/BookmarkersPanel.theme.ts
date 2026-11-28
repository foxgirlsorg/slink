import { cva } from 'class-variance-authority';

export const bookmarkersPanelListTheme = cva(['border-t border-border']);

export const bookmarkersPanelItemTheme = cva([
  'flex items-center gap-3 px-4 py-3',
  'border-b border-border',
  'last:border-b-0',
  'hover:bg-surface-secondary',
  'transition-colors duration-150',
]);

export const bookmarkersPanelItemNameTheme = cva([
  'text-sm font-medium',
  'text-foreground',
  'truncate',
]);

export const bookmarkersPanelItemDateTheme = cva([
  'text-xs',
  'text-foreground-muted',
]);

export const bookmarkersPanelEmptyTheme = cva([
  'py-6 px-4',
  'text-center text-sm',
  'text-foreground-muted',
]);

export const bookmarkersPanelErrorTheme = cva([
  'px-4 py-3',
  'text-sm text-danger',
]);

export const bookmarkersPanelMoreTheme = cva([
  'w-full flex items-center justify-center gap-2 px-4 py-3',
  'text-sm font-medium',
  'text-primary',
  'hover:bg-surface-secondary',
  'disabled:opacity-50 disabled:cursor-not-allowed',
  'transition-colors duration-150',
]);
