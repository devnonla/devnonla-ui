import type { KeyboardEvent as ReactKeyboardEvent } from "react";

/**
 * True when a keydown belongs to an active IME composition (e.g. the Enter that
 * confirms a Vietnamese/CJK candidate). `keyCode === 229` covers Safari, which
 * fires `compositionend` (resetting `isComposing`) before the confirming keydown.
 * Only use it behind an `Enter` check: mobile virtual keyboards report 229 for
 * ordinary keys too.
 */
export function isImeKeyDown(e: KeyboardEvent | ReactKeyboardEvent): boolean {
  const native = "nativeEvent" in e ? e.nativeEvent : e;
  return native.isComposing || native.keyCode === 229;
}
