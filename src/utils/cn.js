/** Lightweight class-name combiner — filters falsy values, no dependency needed. */
export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}
