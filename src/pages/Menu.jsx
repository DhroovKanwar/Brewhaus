import { useMemo, useState } from 'react';
import { usePageMeta } from '../hooks/usePageMeta';
import { useAsync } from '../hooks/useAsync';
import { useDebounce } from '../hooks/useDebounce';
import { menuService } from '../services/menuService';
import { categoryService } from '../services/categoryService';
import PageHeader from '../components/PageHeader';
import CategoryTabs from '../components/CategoryTabs';
import SearchBar from '../components/SearchBar';
import Filter, { sortMenuItems } from '../components/Filter';
import MenuCard from '../components/MenuCard';
import Pagination from '../components/Pagination';
import { GridSkeleton } from '../components/LoadingSkeleton';
import { EmptyState, ErrorState } from '../components/StateMessage';

const PAGE_SIZE = 9;

export default function Menu() {
  usePageMeta('Menu', 'Browse the full Brewhaus menu — coffee, tea, snacks, mains, and mocktails.');

  const [activeCategory, setActiveCategory] = useState('all');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('default');
  const [page, setPage] = useState(1);
  const debouncedQuery = useDebounce(query);

  const { data: categories } = useAsync(() => categoryService.getAll(), []);
  const { data: items, isLoading, isError, error, refetch } = useAsync(
    () => menuService.getByCategory(activeCategory),
    [activeCategory]
  );

  const filtered = useMemo(() => {
    if (!items) return [];
    const q = debouncedQuery.trim().toLowerCase();
    const searched = q
      ? items.filter(
          (item) => item.title.toLowerCase().includes(q) || item.description.toLowerCase().includes(q)
        )
      : items;
    return sortMenuItems(searched, sort);
  }, [items, debouncedQuery, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleCategoryChange = (slug) => {
    setActiveCategory(slug);
    setPage(1);
  };

  const tabs = [{ slug: 'all', title: 'All' }, ...(categories || [])];

  return (
    <>
      <PageHeader
        eyebrow="Full Menu"
        title="Everything We Serve"
        description="Search, filter by category, or sort by price and rating to find exactly what you're craving."
        breadcrumbItems={[{ label: 'Menu' }]}
      />
      <section className="container-cafe py-16">
        <div className="mb-10 flex flex-col gap-6">
          <CategoryTabs categories={tabs} active={activeCategory} onChange={handleCategoryChange} />
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <SearchBar value={query} onChange={(v) => { setQuery(v); setPage(1); }} />
            <Filter value={sort} onChange={setSort} />
          </div>
        </div>

        {isLoading && <GridSkeleton count={9} />}
        {isError && <ErrorState message={error} onRetry={refetch} />}
        {items && filtered.length === 0 && (
          <EmptyState
            title="No matches found"
            description="Try a different search term or switch categories."
          />
        )}
        {items && filtered.length > 0 && (
          <>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {paginated.map((item, i) => (
                <MenuCard key={item.id} item={item} index={i} />
              ))}
            </div>
            <div className="mt-12">
              <Pagination page={page} totalPages={totalPages} onChange={setPage} />
            </div>
          </>
        )}
      </section>
    </>
  );
}
