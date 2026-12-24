/**
 * Badge — React implementation.
 *
 * Contract: badge.component.yml (types/defaults generated into badge.types.ts).
 * Drupal twin: badge.twig. Markup and classes must stay identical in both
 * (keep them in sync by hand).
 */
import type { ComponentPropsWithoutRef } from 'react';
import { cx } from '../../src/lib/cx';
import {
  badgeDefaults,
  badgeMeta,
  type BadgeContract,
  type BadgeVariant,
} from './badge.types';

const baseClasses =
  'poc:inline-flex poc:items-center poc:gap-1.5 poc:rounded-full poc:font-medium poc:leading-none poc:whitespace-nowrap';

const variantClasses: Record<BadgeVariant, string> = {
  neutral: 'poc:bg-neutral-subtle poc:text-neutral-strong',
  info: 'poc:bg-info-subtle poc:text-info-strong',
  success: 'poc:bg-success-subtle poc:text-success-strong',
  warning: 'poc:bg-warning-subtle poc:text-warning-strong',
  danger: 'poc:bg-danger-subtle poc:text-danger-strong',
};

const sizeClasses: Record<NonNullable<BadgeContract['size']>, string> = {
  sm: 'poc:px-2 poc:py-0.5 poc:text-xs',
  md: 'poc:px-2.5 poc:py-1 poc:text-sm',
};

export type BadgeProps = BadgeContract &
  Omit<ComponentPropsWithoutRef<'span'>, keyof BadgeContract | 'children'>;

export function Badge({
  variant,
  size = badgeDefaults.size,
  dot = badgeDefaults.dot,
  label,
  className,
  ...rest
}: BadgeProps) {
  return (
    <span
      // Drupal adds these two attributes to every SDC root element.
      data-component-id={badgeMeta.id}
      data-component-variant={variant || undefined}
      className={cx(baseClasses, variantClasses[variant ?? 'neutral'], sizeClasses[size], className)}
      {...rest}
    >
      {dot && <span className="poc:size-1.5 poc:rounded-full poc:bg-current" aria-hidden="true" />}
      {label}
    </span>
  );
}
