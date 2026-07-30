import { useState } from 'react';
import { usePageMeta } from '../hooks/usePageMeta';
import { useAsync } from '../hooks/useAsync';
import { galleryService } from '../services/galleryService';
import { galleryFilters } from '../data/gallery';
import PageHeader from '../components/PageHeader';
import GalleryGrid from '../components/GalleryGrid';
import { GridSkeleton } from '../components/LoadingSkeleton';
import { EmptyState, ErrorState } from '../components/StateMessage';
import { cn } from '../utils/cn';

export default function Gallery() {
  usePageMeta('Gallery', 'A look inside Brewhaus & Co. — our space, our food, and our people.');

  const [filter, setFilter] = useState('all');
  const { data, isLoading, isError, error, refetch } = useAsync(() => galleryService.getAll(), []);

  const filtered = data ? (filter === 'all' ? data : data.filter((img) => img.category === filter)) : [];

  return (
    <>
      <PageHeader
        eyebrow="Gallery"
        title="Moments from Brewhaus"
        description="A look at our space, our food, and the people who make it feel like home."
        breadcrumbItems={[{ label: 'Gallery' }]}
      />
      <section className="container-cafe py-16">
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {galleryFilters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                'rounded-full border px-5 py-2 text-sm font-medium capitalize transition',
                filter === f
                  ? 'border-espresso-700 bg-espresso-700 text-cream'
                  : 'border-espresso-700/15 text-espresso-500 hover:border-espresso-700/40'
              )}
            >
              {f}
            </button>
          ))}
        </div>

        {isLoading && <GridSkeleton count={9} />}
        {isError && <ErrorState message={error} onRetry={refetch} />}
        {data && filtered.length === 0 && <EmptyState title="No photos in this category yet" />}
        {data && filtered.length > 0 && <GalleryGrid images={filtered} />}
      </section>
    </>
  );
}
