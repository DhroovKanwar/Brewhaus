import { Link } from 'react-router-dom';
import { useState } from 'react';
import {
  FaCoffee,
  FaInstagram,
  FaFacebookF,
  FaTwitter,
  FaPinterestP,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaPaperPlane,
} from 'react-icons/fa';
import { SITE, FOOTER_LINKS } from '../constants/site';
import { contactService } from '../services/contactService';
import { useToast } from '../context';
import { isValidEmail } from '../utils/validators';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { showToast } = useToast();

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!isValidEmail(email)) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }
    setIsSubmitting(true);
    try {
      const res = await contactService.subscribeNewsletter(email);
      showToast(res.message, 'success');
      setEmail('');
    } catch (err) {
      showToast(err.message || 'Could not subscribe right now.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer className="mt-24 border-t border-espresso-700/10 bg-espresso-800 text-cream">
      <div className="container-cafe grid grid-cols-1 gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-4">
          <Link to="/" className="flex items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold text-espresso-800">
              <FaCoffee size={16} />
            </span>
            <span className="font-display text-xl font-semibold">{SITE.shortName}</span>
          </Link>
          <p className="text-sm leading-relaxed text-cream/60">{SITE.description}</p>
          <div className="flex items-center gap-3 pt-1">
            {[
              { icon: FaInstagram, href: SITE.social.instagram, label: 'Instagram' },
              { icon: FaFacebookF, href: SITE.social.facebook, label: 'Facebook' },
              { icon: FaTwitter, href: SITE.social.twitter, label: 'Twitter' },
              { icon: FaPinterestP, href: SITE.social.pinterest, label: 'Pinterest' },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-cream/10 transition hover:bg-gold hover:text-espresso-800"
              >
                <Icon size={13} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-4 font-display text-sm font-semibold uppercase tracking-wide text-gold">Explore</h4>
          <ul className="space-y-3">
            {FOOTER_LINKS.explore.map((link) => (
              <li key={link.path}>
                <Link to={link.path} className="text-sm text-cream/70 transition hover:text-gold">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-display text-sm font-semibold uppercase tracking-wide text-gold">Support</h4>
          <ul className="space-y-3">
            {FOOTER_LINKS.support.map((link) => (
              <li key={link.path}>
                <Link to={link.path} className="text-sm text-cream/70 transition hover:text-gold">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-5 space-y-3 text-sm text-cream/70">
            <li className="flex items-start gap-2">
              <FaMapMarkerAlt className="mt-1 shrink-0 text-gold" size={12} /> {SITE.address}
            </li>
            <li className="flex items-center gap-2">
              <FaPhoneAlt className="shrink-0 text-gold" size={12} /> {SITE.phone}
            </li>
            <li className="flex items-center gap-2">
              <FaEnvelope className="shrink-0 text-gold" size={12} /> {SITE.email}
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-display text-sm font-semibold uppercase tracking-wide text-gold">Newsletter</h4>
          <p className="mb-4 text-sm text-cream/60">
            Roasting notes, seasonal menu drops, and event invites — no more than twice a month.
          </p>
          <form onSubmit={handleSubscribe} className="flex items-center gap-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              aria-label="Email address"
              className="w-full rounded-full border border-cream/15 bg-cream/5 px-4 py-2.5 text-sm text-cream placeholder:text-cream/40 outline-none focus:border-gold"
            />
            <button
              type="submit"
              disabled={isSubmitting}
              aria-label="Subscribe"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold text-espresso-800 transition hover:bg-gold-light disabled:opacity-50"
            >
              <FaPaperPlane size={13} />
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-cream/10 py-6">
        <div className="container-cafe flex flex-col items-center justify-between gap-3 text-xs text-cream/50 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <p>Crafted with care for coffee people.</p>
        </div>
      </div>
    </footer>
  );
}
