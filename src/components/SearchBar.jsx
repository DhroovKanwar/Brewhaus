import { FaSearch, FaTimes } from 'react-icons/fa';

export default function SearchBar({ value, onChange, placeholder = 'Search the menu\u2026' }) {
  return (
    <div className="relative w-full max-w-sm">
      <FaSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-espresso-300" size={14} />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label="Search menu"
        className="input-field pl-10 pr-9"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-espresso-300 hover:text-espresso-700"
        >
          <FaTimes size={12} />
        </button>
      )}
    </div>
  );
}
