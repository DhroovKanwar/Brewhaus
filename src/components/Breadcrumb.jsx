import { Link } from 'react-router-dom';
import { FaChevronRight, FaHome } from 'react-icons/fa';

export default function Breadcrumb({ items = [] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-espresso-400">
      <Link to="/" className="flex items-center gap-1 transition hover:text-caramel">
        <FaHome size={12} /> Home
      </Link>
      {items.map((item, i) => (
        <span key={item.label} className="flex items-center gap-2">
          <FaChevronRight size={9} className="text-espresso-300" />
          {item.path && i !== items.length - 1 ? (
            <Link to={item.path} className="transition hover:text-caramel">
              {item.label}
            </Link>
          ) : (
            <span className="font-medium text-espresso-700">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
