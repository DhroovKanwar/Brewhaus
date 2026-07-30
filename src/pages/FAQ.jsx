import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';
import { useAsync } from '../hooks/useAsync';
import { faqService } from '../services/faqService';
import PageHeader from '../components/PageHeader';
import FAQAccordion from '../components/FAQAccordion';
import Button from '../components/Button';
import { ErrorState } from '../components/StateMessage';
import { SkeletonLine } from '../components/LoadingSkeleton';

export default function FAQ() {
  usePageMeta('FAQ', 'Answers to common questions about visiting, working from, or booking Brewhaus & Co.');

  const { data, isLoading, isError, error, refetch } = useAsync(() => faqService.getAll(), []);

  return (
    <>
      <PageHeader
        eyebrow="Support"
        title="Frequently Asked Questions"
        description="Can't find what you're looking for? Reach out and we'll get back to you directly."
        breadcrumbItems={[{ label: 'FAQ' }]}
      />
      <section className="container-cafe py-16">
        <div className="mx-auto max-w-2xl">
          {isLoading && (
            <div className="space-y-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <SkeletonLine key={i} className="h-14 w-full rounded-2xl" />
              ))}
            </div>
          )}
          {isError && <ErrorState message={error} onRetry={refetch} />}
          {data && <FAQAccordion items={data} />}

          <div className="mt-12 flex flex-col items-center gap-3 text-center">
            <p className="text-espresso-400">Still have a question?</p>
            <Button as={Link} to="/contact" variant="secondary">
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
