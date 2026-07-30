import { motion } from 'framer-motion';
import SectionTitle from '../SectionTitle';

export default function OurStory() {
  return (
    <section className="bg-espresso-800 py-24 text-cream">
      <div className="container-cafe grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <img
            src="https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=900&q=80"
            alt="Original Brewhaus storefront interior"
            className="aspect-[4/5] w-full rounded-4xl object-cover"
          />
          <div className="absolute -bottom-6 -right-6 hidden max-w-[220px] rounded-2xl bg-gold p-5 text-espresso-800 shadow-soft sm:block">
            <p className="font-display text-3xl font-semibold">2018</p>
            <p className="text-xs font-medium uppercase tracking-wide">Roasting our first batch</p>
          </div>
        </motion.div>

        <div className="text-left">
          <SectionTitle
            align="left"
            eyebrow="Our Story"
            title="Started with one roaster, a folding table, and Saturday market crowds."
          />
          <div className="mt-6 space-y-4 text-cream/70">
            <p>
              Brewhaus began in 2018 as a weekend stall — one drum roaster, a folding table, and a
              habit of over-brewing so nobody left without a taste. Word spread faster than the
              beans could roast.
            </p>
            <p>
              Today we occupy a converted print shop downtown, but the instinct hasn't changed:
              roast small, serve warm, and treat every regular like they've been coming for years —
              because most of them have.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
