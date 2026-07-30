import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowRight, FaCalendarAlt, FaStar } from 'react-icons/fa';
import Button from '../Button';

function SteamCurl({ delay = 0, x = 0 }) {
  return (
    <motion.span
      className="absolute bottom-full h-10 w-1.5 rounded-full bg-gradient-to-t from-cream/0 via-cream/70 to-cream/0"
      style={{ left: x }}
      animate={{ y: [-4, -34, -4], opacity: [0, 0.7, 0], scaleY: [0.8, 1.3, 0.8] }}
      transition={{ duration: 3.2, repeat: Infinity, delay, ease: 'easeInOut' }}
    />
  );
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-espresso-800 pb-24 pt-16 text-cream sm:pt-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(200,155,74,0.18),transparent_45%),radial-gradient(circle_at_80%_70%,rgba(200,155,74,0.12),transparent_40%)]" />

      <div className="container-cafe relative grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="flex flex-col items-start gap-6"
        >
          <span className="eyebrow text-gold">
            <FaStar size={10} /> Voted Best New Cafe, 2026
          </span>
          <h1 className="font-display text-4xl font-semibold leading-[1.08] sm:text-5xl lg:text-6xl">
            Slow mornings deserve a{' '}
            <span className="relative italic text-gold">
              proper
              <svg
                className="absolute -bottom-2 left-0 w-full text-gold/60"
                viewBox="0 0 200 12"
                fill="none"
                preserveAspectRatio="none"
              >
                <path d="M2 9C40 2 160 2 198 9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>{' '}
            cup of coffee.
          </h1>
          <p className="max-w-md text-base leading-relaxed text-cream/70">
            Small-batch roasted beans, hand-poured with care, served in a space built for
            lingering. Come for the espresso, stay for the second cup.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Button as={Link} to="/menu" icon={FaArrowRight}>
              Explore the Menu
            </Button>
            <Button as={Link} to="/reservation" variant="secondary" icon={FaCalendarAlt} iconPosition="left"
              className="border-cream/25 text-cream hover:border-cream hover:bg-cream/10">
              Reserve a Table
            </Button>
          </div>

          <div className="flex items-center gap-6 pt-6 text-sm text-cream/60">
            <div>
              <p className="font-display text-2xl font-semibold text-cream">4.9</p>
              <p>Average rating</p>
            </div>
            <div className="h-8 w-px bg-cream/15" />
            <div>
              <p className="font-display text-2xl font-semibold text-cream">12k+</p>
              <p>Cups served monthly</p>
            </div>
            <div className="h-8 w-px bg-cream/15" />
            <div>
              <p className="font-display text-2xl font-semibold text-cream">6</p>
              <p>Single origins in rotation</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.15 }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="relative overflow-hidden rounded-4xl border border-cream/10 shadow-soft">
            <img
              src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80"
              alt="Barista pouring latte art into a warm ceramic cup"
              className="h-[440px] w-full object-cover sm:h-[520px]"
            />
            <div className="absolute inset-x-6 bottom-6 rounded-2xl bg-cream/95 p-4 text-espresso-800 shadow-card backdrop-blur">
              <div className="relative mx-auto h-6 w-16">
                <SteamCurl delay={0} x={4} />
                <SteamCurl delay={0.9} x={26} />
                <SteamCurl delay={1.8} x={48} />
              </div>
              <p className="text-center font-mono text-xs uppercase tracking-[0.2em] text-caramel">
                Freshly Poured, Every Order
              </p>
            </div>
          </div>
          <div className="absolute -right-6 -top-6 hidden h-24 w-24 rounded-full bg-gold/20 blur-2xl sm:block" />
        </motion.div>
      </div>
    </section>
  );
}
