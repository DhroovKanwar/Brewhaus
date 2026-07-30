import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowRight, FaClock, FaGift } from 'react-icons/fa';

const OFFERS = [
  {
    id: 'off-1',
    title: 'Happy Hour',
    tagline: '3 – 5 PM, Mon–Fri',
    description: '20% off all cold brews and iced teas. No code needed — just walk in.',
    icon: FaClock,
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'off-2',
    title: 'Loyalty Stamp Card',
    tagline: 'Every 9th drink free',
    description: 'Pick up a card at the counter — digital tracking coming with our next app update.',
    icon: FaGift,
    image: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=800&q=80',
  },
];

export default function SpecialOffers() {
  return (
    <section className="container-cafe py-20">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {OFFERS.map((offer, i) => (
          <motion.div
            key={offer.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="group relative overflow-hidden rounded-4xl"
          >
            <img
              src={offer.image}
              alt=""
              className="h-72 w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso-900/85 via-espresso-900/30 to-transparent" />
            <div className="absolute inset-0 flex flex-col justify-end gap-2 p-8 text-cream">
              <offer.icon className="text-gold" size={20} />
              <h3 className="font-display text-2xl font-semibold">{offer.title}</h3>
              <p className="font-mono text-xs uppercase tracking-wide text-gold">{offer.tagline}</p>
              <p className="max-w-sm text-sm text-cream/80">{offer.description}</p>
              <Link
                to="/menu"
                className="mt-3 inline-flex w-fit items-center gap-2 text-sm font-semibold text-cream link-underline"
              >
                See eligible items <FaArrowRight size={12} />
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
