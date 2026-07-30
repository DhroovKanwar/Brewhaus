import { cn } from '../utils/cn';

export default function CategoryTabs({ categories, active, onChange }) {
  return (
    <div className="flex flex-wrap justify-center gap-2" role="tablist" aria-label="Menu categories">
      {categories.map((cat) => {
        const isActive = active === cat.slug;
        return (
          <button
            key={cat.slug}
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(cat.slug)}
            className={cn(
              'rounded-full border px-5 py-2 text-sm font-medium capitalize transition-all duration-300',
              isActive
                ? 'border-espresso-700 bg-espresso-700 text-cream shadow-card'
                : 'border-espresso-700/15 bg-transparent text-espresso-500 hover:border-espresso-700/40 hover:text-espresso-700'
            )}
          >
            {cat.title}
          </button>
        );
      })}
    </div>
  );
}
