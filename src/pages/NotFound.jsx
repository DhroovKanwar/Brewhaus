import { Link } from 'react-router-dom';
import { FaCoffee, FaArrowLeft } from 'react-icons/fa';
import { usePageMeta } from '../hooks/usePageMeta';
import Button from '../components/Button';

export default function NotFound() {
  usePageMeta('Page Not Found', 'The page you\u2019re looking for doesn\u2019t exist.');

  return (
    <section className="container-cafe flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <span className="flex h-20 w-20 items-center justify-center rounded-full bg-gold/15 text-gold-dark">
        <FaCoffee size={28} />
      </span>
      <h1 className="mt-6 font-display text-6xl font-semibold text-espresso-800">404</h1>
      <p className="mt-3 max-w-sm text-espresso-400">
        Looks like this page got poured out. Let's get you back to something warm.
      </p>
      <Button as={Link} to="/" icon={FaArrowLeft} iconPosition="left" className="mt-8">
        Back to Home
      </Button>
    </section>
  );
}
