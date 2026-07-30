import { motion } from 'framer-motion';
import { FaQuoteLeft } from 'react-icons/fa';
import RatingStars from './RatingStars';

export default function ReviewCard({ review, index = 0 }) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, delay: (index % 3) * 0.08 }}
      className="card-surface flex h-full flex-col gap-4 p-6"
    >
      <FaQuoteLeft className="text-2xl text-gold/50" />
      <blockquote className="flex-1 text-sm leading-relaxed text-espresso-600">
        {review.quote}
      </blockquote>
      <RatingStars rating={review.rating} />
      <figcaption className="flex items-center gap-3 pt-2">
        <img src={review.avatar} alt="" className="h-11 w-11 rounded-full object-cover" />
        <div>
          <p className="text-sm font-semibold text-espresso-800">{review.name}</p>
          <p className="text-xs text-espresso-400">{review.role}</p>
        </div>
      </figcaption>
    </motion.figure>
  );
}
