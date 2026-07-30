import { usePageMeta } from '../hooks/usePageMeta';
import { useAsync } from '../hooks/useAsync';
import { testimonialService } from '../services/testimonialService';
import PageHeader from '../components/PageHeader';
import ReviewCard from '../components/ReviewCard';
import { GridSkeleton, MenuCardSkeleton } from '../components/LoadingSkeleton';
import { ErrorState } from '../components/StateMessage';

export default function Testimonials() {
  usePageMeta('Testimonials', 'What our regulars say about Brewhaus & Co.');

  const { data, isLoading, isError, error, refetch } = useAsync(() => testimonialService.getAll(), []);

  return (
    <>
      <PageHeader
        eyebrow="Reviews"
        title="What Regulars Say"
        description="We're grateful for every review — here's a sample of what's been shared with us."
        breadcrumbItems={[{ label: 'Testimonials' }]}
      />
      <section className="container-cafe py-16">
        {isLoading && <GridSkeleton count={6} Component={MenuCardSkeleton} />}
        {isError && <ErrorState message={error} onRetry={refetch} />}
        {data && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.map((review, i) => (
              <ReviewCard key={review.id} review={review} index={i} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
