import { motion } from 'framer-motion';
import Breadcrumb from './Breadcrumb';

export default function PageHeader({ eyebrow, title, description, breadcrumbItems = [] }) {
  return (
    <section className="relative overflow-hidden bg-espresso-800 py-16 text-cream sm:py-20">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_25%,rgba(200,155,74,0.16),transparent_45%)]" />
      <div className="container-cafe relative flex flex-col gap-4">
        <div className="text-cream/60 [&_a]:text-cream/60 [&_a:hover]:text-gold [&_span]:text-cream">
          <Breadcrumb items={breadcrumbItems} />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {eyebrow && <span className="eyebrow mb-3 text-gold">{eyebrow}</span>}
          <h1 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">{title}</h1>
          {description && <p className="mt-3 max-w-xl text-cream/70">{description}</p>}
        </motion.div>
      </div>
    </section>
  );
}
