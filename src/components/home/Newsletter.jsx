import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelopeOpenText } from 'react-icons/fa';
import { contactService } from '../../services/contactService';
import { useToast } from '../../context';
import { isValidEmail } from '../../utils/validators';
import Button from '../Button';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { showToast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isValidEmail(email)) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }
    setIsSubmitting(true);
    try {
      const res = await contactService.subscribeNewsletter(email);
      showToast(res.message);
      setEmail('');
    } catch (err) {
      showToast(err.message || 'Could not subscribe right now.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="container-cafe py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.5 }}
        className="mx-auto flex max-w-2xl flex-col items-center gap-4 rounded-4xl border border-gold/20 bg-cream-deep/60 px-8 py-12 text-center"
      >
        <FaEnvelopeOpenText className="text-2xl text-gold-dark" />
        <h2 className="font-display text-2xl font-semibold sm:text-3xl">Get 10% off your first order</h2>
        <p className="max-w-sm text-sm text-espresso-400">
          Join our list for seasonal menu drops, roasting notes, and the occasional surprise discount.
        </p>
        <form onSubmit={handleSubmit} className="mt-3 flex w-full max-w-sm flex-col gap-3 sm:flex-row">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            aria-label="Email address"
            className="input-field flex-1"
          />
          <Button type="submit" isLoading={isSubmitting} className="shrink-0">
            Subscribe
          </Button>
        </form>
      </motion.div>
    </section>
  );
}
