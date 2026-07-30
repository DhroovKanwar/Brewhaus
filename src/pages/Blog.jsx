import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaRegClock, FaArrowRight } from 'react-icons/fa';
import { usePageMeta } from '../hooks/usePageMeta';
import { useAsync } from '../hooks/useAsync';
import { blogService } from '../services/blogService';
import PageHeader from '../components/PageHeader';
import { GridSkeleton, MenuCardSkeleton } from '../components/LoadingSkeleton';
import { ErrorState } from '../components/StateMessage';
import { formatDate } from '../utils/formatters';

export default function Blog() {
  usePageMeta('Blog', 'Coffee education, behind-the-scenes stories, and guides from the Brewhaus team.');

  const { data, isLoading, isError, error, refetch } = useAsync(() => blogService.getAll(), []);

  return (
    <>
      <PageHeader
        eyebrow="Journal"
        title="Stories, Guides & Notes"
        description="Coffee education, behind-the-scenes looks, and the occasional pairing guide."
        breadcrumbItems={[{ label: 'Blog' }]}
      />
      <section className="container-cafe py-16">
        {isLoading && <GridSkeleton count={4} Component={MenuCardSkeleton} />}
        {isError && <ErrorState message={error} onRetry={refetch} />}
        {data && (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            {data.map((post, i) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: (i % 4) * 0.06 }}
                className="card-surface group overflow-hidden"
              >
                <Link to={`/blog/${post.slug}`} className="block overflow-hidden">
                  <img src={post.image} alt={post.title} loading="lazy" className="h-56 w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </Link>
                <div className="flex flex-col gap-3 p-6">
                  <span className="eyebrow">{post.category}</span>
                  <Link to={`/blog/${post.slug}`}>
                    <h2 className="font-display text-xl font-semibold text-espresso-800 transition-colors group-hover:text-caramel">
                      {post.title}
                    </h2>
                  </Link>
                  <p className="text-sm text-espresso-400">{post.excerpt}</p>
                  <div className="mt-1 flex items-center justify-between text-xs text-espresso-300">
                    <span>{formatDate(post.date)} &middot; {post.author}</span>
                    <span className="flex items-center gap-1">
                      <FaRegClock size={10} /> {post.readTime} min
                    </span>
                  </div>
                  <Link
                    to={`/blog/${post.slug}`}
                    className="mt-2 inline-flex w-fit items-center gap-2 text-sm font-semibold text-espresso-700 link-underline"
                  >
                    Read Story <FaArrowRight size={11} />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
