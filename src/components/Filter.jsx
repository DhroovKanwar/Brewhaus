import { FaSortAmountDown } from 'react-icons/fa';

const OPTIONS = [
  { value: 'default', label: 'Sort: Recommended' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating-desc', label: 'Rating: Highest first' },
  { value: 'title-asc', label: 'Name: A to Z' },
];

export default function Filter({ value, onChange }) {
  return (
    <div className="relative">
      <FaSortAmountDown className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-espresso-300" size={13} />
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Sort menu items"
        className="input-field cursor-pointer appearance-none pl-10 pr-8"
      >
        {OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export function sortMenuItems(items, sortValue) {
  const sorted = [...items];
  switch (sortValue) {
    case 'price-asc':
      return sorted.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return sorted.sort((a, b) => b.price - a.price);
    case 'rating-desc':
      return sorted.sort((a, b) => b.rating - a.rating);
    case 'title-asc':
      return sorted.sort((a, b) => a.title.localeCompare(b.title));
    default:
      return sorted;
  }
}
