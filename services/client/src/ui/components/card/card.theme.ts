import { cardVariants } from '@heroui/styles/components/card';

export type CardElevation = 'raised' | 'flat';

export interface CardVariants {
  elevation?: CardElevation | null;
}

export interface CardTitleVariants {
  size?: 'lg' | 'md' | null;
}

const card = cardVariants({ variant: 'default' });

/**
 * HeroUI card surface. `raised` uses the HeroUI surface shadow, `flat` drops
 * the shadow and draws a hairline border instead.
 */
export function cardTheme({ elevation }: CardVariants = {}): string {
  return card.base({
    class:
      elevation === 'flat' ? 'border border-border shadow-none' : undefined,
  });
}

/**
 * Card title. Wraps long titles inside the card instead of pushing the layout.
 */
export function cardTitleTheme({ size }: CardTitleVariants = {}): string {
  return card.title({
    class: [
      'min-w-0 font-semibold leading-tight [overflow-wrap:anywhere]',
      size === 'md' ? 'block text-base sm:text-lg' : 'text-lg sm:text-xl',
    ].join(' '),
  });
}

/** Card header row. Lets its children shrink so titles can wrap. */
export function cardHeaderTheme(): string {
  return card.header({ class: 'min-w-0 gap-1' });
}

/**
 * Card footer for actions. Items wrap as whole units on narrow screens and
 * right-align from `sm` up.
 */
export function cardFooterTheme(): string {
  return card.footer({
    class: 'min-w-0 flex-wrap justify-end gap-2 [&>*]:min-w-0',
  });
}
