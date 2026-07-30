import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCoffee, FaBars, FaTimes, FaMoon, FaSun, FaCalendarAlt } from 'react-icons/fa';
import { NAV_LINKS, SITE } from '../constants/site';
import { useScrollPosition } from '../hooks/useScrollPosition';
import { useTheme } from '../context';
import { cn } from '../utils/cn';
import Button from './Button';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const scrolled = useScrollPosition(24);
  const { theme, toggleTheme } = useTheme();

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled || isOpen
          ? 'bg-cream/90 shadow-card backdrop-blur-md dark:bg-espresso-800/90'
          : 'bg-transparent'
      )}
    >
      <div className="container-cafe flex h-20 items-center justify-between">
        <Link to="/" className="flex items-center gap-2" onClick={() => setIsOpen(false)}>
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-espresso-700 text-gold">
            <FaCoffee size={16} />
          </span>
          <span className="font-display text-xl font-semibold tracking-tight text-espresso-800">
            {SITE.shortName}
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                cn(
                  'link-underline text-sm font-medium text-espresso-600 transition-colors hover:text-espresso-800',
                  isActive && 'text-espresso-800 after:w-full'
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <button
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="flex h-10 w-10 items-center justify-center rounded-full text-espresso-500 transition hover:bg-espresso-700/5"
          >
            {theme === 'light' ? <FaMoon size={14} /> : <FaSun size={14} />}
          </button>
          <Button as={Link} to="/reservation" variant="gold" icon={FaCalendarAlt} iconPosition="left">
            Reserve a Table
          </Button>
        </div>

        <button
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          className="flex h-10 w-10 items-center justify-center rounded-full text-espresso-700 lg:hidden"
        >
          {isOpen ? <FaTimes size={18} /> : <FaBars size={18} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-espresso-700/10 bg-cream lg:hidden"
          >
            <div className="container-cafe flex flex-col gap-1 py-4">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'rounded-xl px-3 py-3 text-sm font-medium text-espresso-600',
                      isActive && 'bg-espresso-700/5 text-espresso-800'
                    )
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <div className="mt-2 flex items-center justify-between px-3">
                <button
                  onClick={toggleTheme}
                  className="flex items-center gap-2 text-sm text-espresso-500"
                >
                  {theme === 'light' ? <FaMoon size={14} /> : <FaSun size={14} />}
                  {theme === 'light' ? 'Dark mode' : 'Light mode'}
                </button>
              </div>
              <Button as={Link} to="/reservation" variant="gold" className="mt-3" onClick={() => setIsOpen(false)}>
                Reserve a Table
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
