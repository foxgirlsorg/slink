import { cn } from '@slink/utils/ui/index.js';

/**
 * Flat HeroUI card for a settings section. It holds the header, the rows and
 * the footer, so the whole section reads as one surface (no outer border).
 */
export const settingsCardTheme = (className?: string): string =>
  cn('overflow-hidden rounded-3xl bg-surface shadow-surface', className);

/**
 * Rows wrapper. Hairlines go between rows, so the divide classes belong on the
 * element that directly contains the rows (even when a `<form>` wraps it).
 */
export const settingsRowsTheme = (className?: string): string =>
  cn('divide-y divide-separator', className);

/** Footer band inside the card that holds the section's save action. */
export const settingsFooterTheme = (className?: string): string =>
  cn(
    'flex flex-wrap items-center justify-end gap-3 border-t border-separator px-5 py-3',
    className,
  );

/**
 * Standalone settings list: a card with rows, for lists that are not wrapped
 * in a `SettingsSection` (skeletons, provider lists, inline forms).
 */
export const settingsListTheme = (className?: string): string =>
  settingsRowsTheme(settingsCardTheme(className));
