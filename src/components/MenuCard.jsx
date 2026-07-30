import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaLeaf } from 'react-icons/fa';
import RatingStars from './RatingStars';
import Badge from './Badge';
import { formatPrice } from '../utils/formatters';

export default function MenuCard({ item, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, delay: Math.min(index, 6) * 0.05, ease: 'easeOut' }}
      className="card-surface group flex flex-col overflow-hidden transition-shadow hover:shadow-soft"
    >
      <Link to={`/menu/${item.slug}`} className="relative block overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          className="h-48 w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute left-3 top-3 flex flex-col gap-2">
          {item.featured && <Badge variant="gold">Featured</Badge>}
          {!item.availability && <Badge variant="danger">Sold out</Badge>}
        </div>
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex items-start justify-between gap-2">
          <Link to={`/menu/${item.slug}`}>
            <h3 className="font-display text-lg font-semibold text-espresso-800 transition-colors group-hover:text-caramel">
              {item.title}
            </h3>
          </Link>
          <span className="font-mono text-sm font-semibold text-caramel">{formatPrice(item.price)}</span>
        </div>
        <p className="line-clamp-2 text-sm text-espresso-400">{item.description}</p>
        <div className="mt-auto flex items-center justify-between pt-3">
          <RatingStars rating={item.rating} />
          <Link
            to={`/menu/${item.slug}`}
            className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-espresso-500 link-underline"
          >
            <FaLeaf className="text-caramel" size={11} /> Details
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
