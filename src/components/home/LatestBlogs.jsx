import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowRight, FaRegClock } from 'react-icons/fa';
import { blogService } from '../../services/blogService';
import { useAsync } from '../../hooks/useAsync';
import SectionTitle from '../SectionTitle';
import { GridSkeleton, MenuCardSkeleton } from '../LoadingSkeleton';
import { ErrorState } from '../StateMessage';
import { formatDate } from '../../utils/formatters';

export default function LatestBlogs() {
  const { data, isLoading, isError, error, refetch } = useAsync(() => blogService.getAll(), []);

  return (
    <section className="container-cafe py-20">
      <SectionTitle eyebrow="From the journal" title="Latest From the Blog" />
      <div className="mt-12">
        {isLoading && <GridSkeleton count={3} Component={MenuCardSkeleton} />}
        {isError && <ErrorState message={error} onRetry={refetch} />}
        {data && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.slice(0, 3).map((post, i) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="card-surface group overflow-hidden"
              >
                <Link to={`/blog/${post.slug}`} className="block overflow-hidden">
                  <img src={post.image} alt={post.title} loading="lazy" className="h-48 w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </Link>
                <div className="flex flex-col gap-2 p-5">
                  <span className="eyebrow">{post.category}</span>
                  <Link to={`/blog/${post.slug}`}>
                    <h3 className="font-display text-lg font-semibold text-espresso-800 transition-colors group-hover:text-caramel">
                      {post.title}
                    </h3>
                  </Link>
                  <p className="line-clamp-2 text-sm text-espresso-400">{post.excerpt}</p>
                  <div className="mt-2 flex items-center justify-between text-xs text-espresso-300">
                    <span>{formatDate(post.date)}</span>
                    <span className="flex items-center gap-1">
                      <FaRegClock size={10} /> {post.readTime} min read
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
      <div className="mt-10 flex justify-center">
        <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-espresso-700 link-underline">
          Read More Stories <FaArrowRight size={12} />
        </Link>
      </div>
    </section>
  );
}
