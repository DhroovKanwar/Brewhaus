import { FaStar, FaRegStar, FaStarHalfAlt } from 'react-icons/fa';

export default function RatingStars({ rating = 0, size = 14, showValue = false }) {
  const full = Math.floor(rating);
  const hasHalf = rating - full >= 0.5;
  const empty = 5 - full - (hasHalf ? 1 : 0);

  return (
    <div className="flex items-center gap-1 text-gold" aria-label={`Rated ${rating} out of 5`}>
      {Array.from({ length: full }).map((_, i) => (
        <FaStar key={`f-${i}`} size={size} />
      ))}
      {hasHalf && <FaStarHalfAlt size={size} />}
      {Array.from({ length: empty }).map((_, i) => (
        <FaRegStar key={`e-${i}`} size={size} />
      ))}
      {showValue && <span className="ml-1 text-xs font-medium text-espresso-400">{rating.toFixed(1)}</span>}
    </div>
  );
}
