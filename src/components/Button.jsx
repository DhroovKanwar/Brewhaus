import { cn } from '../utils/cn';

const VARIANTS = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  gold: 'btn-gold',
};

/**
 * Button — thin wrapper so every CTA in the app shares markup/behavior
 * (loading state, disabled state, icon slot) even though styling lives in index.css.
 */
export default function Button({
  children,
  variant = 'primary',
  as: Component = 'button',
  icon: Icon,
  iconPosition = 'right',
  isLoading = false,
  className,
  ...props
}) {
  return (
    <Component className={cn(VARIANTS[variant], className)} disabled={isLoading} {...props}>
      {isLoading ? (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      ) : (
        <>
          {Icon && iconPosition === 'left' && <Icon className="h-4 w-4" />}
          {children}
          {Icon && iconPosition === 'right' && <Icon className="h-4 w-4" />}
        </>
      )}
    </Component>
  );
}
