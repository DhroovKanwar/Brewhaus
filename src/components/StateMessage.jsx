import { FaCoffee, FaExclamationTriangle } from 'react-icons/fa';
import Button from './Button';

export function EmptyState({ title = 'Nothing here yet', description, icon: Icon = FaCoffee }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-espresso-700/15 px-6 py-16 text-center">
      <Icon className="text-3xl text-espresso-300" />
      <h3 className="text-lg font-semibold text-espresso-700">{title}</h3>
      {description && <p className="max-w-sm text-sm text-espresso-400">{description}</p>}
    </div>
  );
}

export function ErrorState({ message = 'Something went wrong.', onRetry }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-red-200 bg-red-50/60 px-6 py-16 text-center">
      <FaExclamationTriangle className="text-3xl text-red-400" />
      <h3 className="text-lg font-semibold text-espresso-700">We hit a snag</h3>
      <p className="max-w-sm text-sm text-espresso-400">{message}</p>
      {onRetry && (
        <Button variant="secondary" onClick={onRetry} className="mt-2">
          Try again
        </Button>
      )}
    </div>
  );
}
