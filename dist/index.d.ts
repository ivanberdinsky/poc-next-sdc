import * as react from 'react';
import { ReactNode, ComponentPropsWithoutRef } from 'react';

declare const badgeMeta: {
    readonly id: "poc_next_sdc:badge";
    readonly name: "Badge";
    readonly status: "experimental";
};
declare const badgeVariants: readonly ["neutral", "info", "success", "warning", "danger"];
type BadgeVariant = (typeof badgeVariants)[number];
declare const badgeDefaults: {
    readonly size: "md";
    readonly dot: false;
};
/** Props/slots contract of "Badge" as declared in badge.component.yml. */
interface BadgeContract {
    /** Variant — one of: neutral, info, success, warning, danger */
    variant?: BadgeVariant;
    /** Size */
    size?: "sm" | "md";
    /** Status dot — Show a small dot before the label. */
    dot?: boolean;
    /** Label (slot) — Badge text. */
    label?: ReactNode;
}

type BadgeProps = BadgeContract & Omit<ComponentPropsWithoutRef<'span'>, keyof BadgeContract | 'children'>;
declare function Badge({ variant, size, dot, label, className, ...rest }: BadgeProps): react.JSX.Element;

export { Badge, badgeDefaults, badgeMeta, badgeVariants };
export type { BadgeContract, BadgeProps, BadgeVariant };
