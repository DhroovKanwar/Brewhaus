import { testimonialService } from '../../services/testimonialService';
import { useAsync } from '../../hooks/useAsync';
import SectionTitle from '../SectionTitle';
import ReviewCard from '../ReviewCard';
import { GridSkeleton } from '../LoadingSkeleton';
import { MenuCardSkeleton } from '../LoadingSkeleton';
import { ErrorState } from '../StateMessage';

export default function TestimonialsSection() {
  const { data, isLoading, isError, error, refetch } = useAsync(() => testimonialService.getAll(), []);

  return (
    <section className="bg-cream-deep/50 py-20">
      <div className="container-cafe">
        <SectionTitle eyebrow="Loved locally" title="What Regulars Say" />
        <div className="mt-12">
          {isLoading && <GridSkeleton count={3} Component={MenuCardSkeleton} />}
          {isError && <ErrorState message={error} onRetry={refetch} />}
          {data && (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {data.slice(0, 3).map((review, i) => (
                <ReviewCard key={review.id} review={review} index={i} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
