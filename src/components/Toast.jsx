import { motion } from 'framer-motion';
import { FaCheckCircle, FaExclamationCircle, FaTimes } from 'react-icons/fa';
import { cn } from '../utils/cn';

export default function Toast({ message, variant = 'success', onDismiss }) {
  const isSuccess = variant === 'success';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 8, scale: 0.95 }}
      className={cn(
        'pointer-events-auto flex min-w-[260px] max-w-sm items-center gap-3 rounded-2xl border px-4 py-3 shadow-soft backdrop-blur-md',
        isSuccess ? 'border-emerald-500/20 bg-emerald-50/95' : 'border-red-500/20 bg-red-50/95'
      )}
      role="status"
    >
      {isSuccess ? (
        <FaCheckCircle className="shrink-0 text-emerald-600" />
      ) : (
        <FaExclamationCircle className="shrink-0 text-red-600" />
      )}
      <p className="flex-1 text-sm text-espresso-700">{message}</p>
      <button
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="shrink-0 text-espresso-300 transition hover:text-espresso-700"
      >
        <FaTimes size={12} />
      </button>
    </motion.div>
  );
}
