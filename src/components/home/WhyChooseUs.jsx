import { motion } from 'framer-motion';
import { FaSeedling, FaFireAlt, FaMugHot, FaWifi } from 'react-icons/fa';
import SectionTitle from '../SectionTitle';

const REASONS = [
  { icon: FaSeedling, title: 'Ethically Sourced', text: 'Direct-trade relationships with growers across four regions.' },
  { icon: FaFireAlt, title: 'Roasted In-House', text: 'Small batches, twice a week, never sitting on a shelf for long.' },
  { icon: FaMugHot, title: 'Made to Order', text: 'Every cup pulled and poured after you order — nothing sits waiting.' },
  { icon: FaWifi, title: 'Built for Lingering', text: 'Fast wifi, real outlets, and seating that doesn\u2019t rush you out.' },
];

export default function WhyChooseUs() {
  return (
    <section className="container-cafe py-20">
      <SectionTitle eyebrow="Why Brewhaus" title="The details we don't compromise on" />
      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {REASONS.map((reason, i) => (
          <motion.div
            key={reason.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            className="card-surface flex flex-col items-start gap-4 p-6"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/15 text-gold-dark">
              <reason.icon size={18} />
            </span>
            <h3 className="font-display text-lg font-semibold">{reason.title}</h3>
            <p className="text-sm text-espresso-400">{reason.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
