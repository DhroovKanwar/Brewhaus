import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';
import { menuService } from '../../services/menuService';
import { categoryService } from '../../services/categoryService';
import { useAsync } from '../../hooks/useAsync';
import SectionTitle from '../SectionTitle';
import CategoryTabs from '../CategoryTabs';
import MenuCard from '../MenuCard';
import { GridSkeleton } from '../LoadingSkeleton';
import { ErrorState, EmptyState } from '../StateMessage';
import Button from '../Button';

export default function PopularMenu() {
  const [active, setActive] = useState('all');
  const { data: categories } = useAsync(() => categoryService.getAll(), []);
  const { data: items, isLoading, isError, error, refetch } = useAsync(
    () => menuService.getByCategory(active),
    [active]
  );

  const tabs = [{ slug: 'all', title: 'All' }, ...(categories || [])];

  return (
    <section className="bg-cream-deep/50 py-20">
      <div className="container-cafe">
        <SectionTitle
          eyebrow="From the pass"
          title="Popular on the Menu"
          description="A rotating spread of what's selling out fastest this month, across coffee, tea, and the kitchen."
        />
        <div className="mt-10">
          <CategoryTabs categories={tabs} active={active} onChange={setActive} />
        </div>
        <div className="mt-10">
          {isLoading && <GridSkeleton count={6} />}
          {isError && <ErrorState message={error} onRetry={refetch} />}
          {items && items.length === 0 && <EmptyState title="No items in this category yet" />}
          {items && items.length > 0 && (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {items.slice(0, 6).map((item, i) => (
                <MenuCard key={item.id} item={item} index={i} />
              ))}
            </div>
          )}
        </div>
        <div className="mt-12 flex justify-center">
          <Button as={Link} to="/menu" variant="secondary" icon={FaArrowRight}>
            View Full Menu
          </Button>
        </div>
      </div>
    </section>
  );
}
