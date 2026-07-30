import { menuService } from '../../services/menuService';
import { useAsync } from '../../hooks/useAsync';
import SectionTitle from '../SectionTitle';
import MenuCard from '../MenuCard';
import { GridSkeleton } from '../LoadingSkeleton';
import { ErrorState } from '../StateMessage';

export default function FeaturedCoffee() {
  const { data, isLoading, isError, error, refetch } = useAsync(
    () => menuService.getByCategory('coffee'),
    []
  );

  return (
    <section className="container-cafe py-20">
      <SectionTitle
        eyebrow="Small-batch roasted"
        title="Featured Coffee"
        description="The espresso-based drinks our regulars order on repeat, made from beans roasted twice a week."
      />
      <div className="mt-12">
        {isLoading && <GridSkeleton count={4} />}
        {isError && <ErrorState message={error} onRetry={refetch} />}
        {data && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {data.slice(0, 4).map((item, i) => (
              <MenuCard key={item.id} item={item} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
