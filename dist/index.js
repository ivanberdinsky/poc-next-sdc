// src/lib/cx.ts
function cx(...values) {
  return values.filter(Boolean).join(" ");
}

// components/badge/badge.types.ts
var badgeMeta = {
  id: "poc_next_sdc:badge",
  name: "Badge",
  status: "experimental"
};
var badgeVariants = ["neutral", "info", "success", "warning", "danger"];
var badgeDefaults = {
  size: "md",
  dot: false
};

// components/badge/badge.tsx
import { jsx, jsxs } from "react/jsx-runtime";
var baseClasses = "poc:inline-flex poc:items-center poc:gap-1.5 poc:rounded-full poc:font-medium poc:leading-none poc:whitespace-nowrap";
var variantClasses = {
  neutral: "poc:bg-neutral-subtle poc:text-neutral-strong",
  info: "poc:bg-info-subtle poc:text-info-strong",
  success: "poc:bg-success-subtle poc:text-success-strong",
  warning: "poc:bg-warning-subtle poc:text-warning-strong",
  danger: "poc:bg-danger-subtle poc:text-danger-strong"
};
var sizeClasses = {
  sm: "poc:px-2 poc:py-0.5 poc:text-xs",
  md: "poc:px-2.5 poc:py-1 poc:text-sm"
};
function Badge({
  variant,
  size = badgeDefaults.size,
  dot = badgeDefaults.dot,
  label,
  className,
  ...rest
}) {
  return /* @__PURE__ */ jsxs(
    "span",
    {
      "data-component-id": badgeMeta.id,
      "data-component-variant": variant || void 0,
      className: cx(baseClasses, variantClasses[variant ?? "neutral"], sizeClasses[size], className),
      ...rest,
      children: [
        dot && /* @__PURE__ */ jsx("span", { className: "poc:size-1.5 poc:rounded-full poc:bg-current", "aria-hidden": "true" }),
        label
      ]
    }
  );
}
export {
  Badge,
  badgeDefaults,
  badgeMeta,
  badgeVariants
};
