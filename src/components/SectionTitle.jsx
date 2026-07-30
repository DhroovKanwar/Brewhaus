import { motion } from 'framer-motion';
import { cn } from '../utils/cn';

export default function SectionTitle({ eyebrow, title, description, align = 'center', className }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={cn(
        'flex flex-col gap-3',
        align === 'center' ? 'items-center text-center' : 'items-start text-left',
        className
      )}
    >
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">{title}</h2>
      {description && (
        <p className={cn('max-w-xl text-espresso-400', align === 'center' && 'mx-auto')}>
          {description}
        </p>
      )}
    </motion.div>
  );
}
