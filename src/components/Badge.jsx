import { cn } from '../utils/cn';

const VARIANTS = {
  gold: 'bg-gold/15 text-gold-dark',
  espresso: 'bg-espresso-700/10 text-espresso-700',
  success: 'bg-emerald-500/10 text-emerald-700',
  danger: 'bg-red-500/10 text-red-600',
};

export default function Badge({ children, variant = 'gold', className }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide',
        VARIANTS[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
