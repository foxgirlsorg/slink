export const ALERT_TYPES = [
  'note',
  'tip',
  'important',
  'warning',
  'caution',
] as const;

export type AlertType = (typeof ALERT_TYPES)[number];

export type AlertStatus =
  'accent' | 'danger' | 'default' | 'success' | 'warning';

/** HeroUI alert status for each GitHub-style alert type. */
export const ALERT_STATUS: Record<AlertType, AlertStatus> = {
  note: 'default',
  tip: 'success',
  important: 'accent',
  warning: 'warning',
  caution: 'danger',
};

export const ALERT_META: Record<AlertType, { label: string; icon: string }> = {
  note: { label: 'Note', icon: 'ph:info' },
  tip: { label: 'Tip', icon: 'ph:lightbulb' },
  important: { label: 'Important', icon: 'ph:megaphone-simple' },
  warning: { label: 'Warning', icon: 'ph:warning' },
  caution: { label: 'Caution', icon: 'ph:warning-octagon' },
};
