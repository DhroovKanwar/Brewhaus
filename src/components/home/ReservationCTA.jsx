import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaCalendarCheck } from 'react-icons/fa';
import Button from '../Button';

export default function ReservationCTA() {
  return (
    <section className="container-cafe py-8">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden rounded-4xl bg-gradient-to-br from-espresso-700 to-espresso-800 px-8 py-16 text-center text-cream sm:px-16"
      >
        <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gold/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-gold/10 blur-3xl" />
        <FaCalendarCheck className="mx-auto mb-4 text-3xl text-gold" />
        <h2 className="font-display text-3xl font-semibold sm:text-4xl">Save your table for the weekend</h2>
        <p className="mx-auto mt-3 max-w-md text-cream/70">
          Weekend mornings fill up fast. Reserve ahead and we'll have your table ready.
        </p>
        <Button as={Link} to="/reservation" variant="gold" className="mt-8">
          Reserve Now
        </Button>
      </motion.div>
    </section>
  );
}
