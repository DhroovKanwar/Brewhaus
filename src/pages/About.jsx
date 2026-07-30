import { motion } from 'framer-motion';
import { FaSeedling, FaAward, FaUsers, FaMugHot } from 'react-icons/fa';
import { usePageMeta } from '../hooks/usePageMeta';
import PageHeader from '../components/PageHeader';
import SectionTitle from '../components/SectionTitle';

const TIMELINE = [
  { year: '2018', text: 'Started as a weekend market stall with one drum roaster.' },
  { year: '2020', text: 'Opened our first permanent location in a converted print shop.' },
  { year: '2022', text: 'Launched our in-house roasting program and single-origin rotation.' },
  { year: '2026', text: 'Serving over 12,000 cups a month across coffee, tea, and food.' },
];

const TEAM = [
  { name: 'Sofia Marin', role: 'Founder & Head Roaster', image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80' },
  { name: 'Owen Blake', role: 'Head Barista', image: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=400&q=80' },
  { name: 'Naomi Reyes', role: 'Pastry Chef', image: 'https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?auto=format&fit=crop&w=400&q=80' },
  { name: 'Theo Park', role: 'Kitchen Lead', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80' },
];

export default function About() {
  usePageMeta('About Us', 'The story, values, and people behind Brewhaus & Co.');

  return (
    <>
      <PageHeader
        eyebrow="Our Story"
        title="A cafe built around slow mornings"
        description="From a folding table at a Saturday market to a full roastery — here's how Brewhaus came to be."
        breadcrumbItems={[{ label: 'About' }]}
      />

      <section className="container-cafe grid grid-cols-1 items-center gap-14 py-20 lg:grid-cols-2">
        <motion.img
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55 }}
          src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=900&q=80"
          alt="Freshly roasted coffee beans"
          className="aspect-[4/5] w-full rounded-4xl object-cover shadow-soft"
        />
        <div>
          <SectionTitle
            align="left"
            eyebrow="What we believe"
            title="Good coffee should feel unhurried"
          />
          <p className="mt-6 text-espresso-500">
            We built Brewhaus on the idea that a great cup of coffee is worth waiting for — and that
            the space around it matters just as much as what's in the cup. Every bean is roasted
            in-house, every pastry is baked before sunrise, and every table is set up for people who
            want to stay a while.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-6">
            {[
              { icon: FaSeedling, label: 'Direct-trade beans' },
              { icon: FaAward, label: 'Award-winning roasts' },
              { icon: FaUsers, label: 'Community-first space' },
              { icon: FaMugHot, label: 'Made-to-order always' },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold/15 text-gold-dark">
                  <Icon size={15} />
                </span>
                <span className="text-sm font-medium text-espresso-600">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-espresso-800 py-20 text-cream">
        <div className="container-cafe">
          <SectionTitle eyebrow="Milestones" title="How We Got Here" className="text-cream" />
          <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {TIMELINE.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="rounded-2xl border border-cream/10 p-6"
              >
                <p className="font-display text-3xl font-semibold text-gold">{item.year}</p>
                <p className="mt-2 text-sm text-cream/70">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-cafe py-20">
        <SectionTitle eyebrow="Meet the Team" title="The People Behind the Counter" />
        <div className="mt-12 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {TEAM.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="text-center"
            >
              <img src={member.image} alt={member.name} loading="lazy" className="mx-auto h-32 w-32 rounded-full object-cover shadow-card" />
              <h3 className="mt-4 font-display font-semibold">{member.name}</h3>
              <p className="text-sm text-espresso-400">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
