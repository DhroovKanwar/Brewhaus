import { useParams, Link } from 'react-router-dom';
import { FaRegClock, FaArrowLeft, FaFacebookF, FaTwitter, FaLinkedinIn } from 'react-icons/fa';
import { usePageMeta } from '../hooks/usePageMeta';
import { useAsync } from '../hooks/useAsync';
import { blogService } from '../services/blogService';
import Breadcrumb from '../components/Breadcrumb';
import Button from '../components/Button';
import { formatDate } from '../utils/formatters';
import { GridSkeleton } from '../components/LoadingSkeleton';
import { ErrorState } from '../components/StateMessage';
import NotFound from './NotFound';

export default function BlogDetails() {
  const { slug } = useParams();
  const { data: post, isLoading, isError, error, refetch } = useAsync(
    () => blogService.getBySlug(slug),
    [slug]
  );
  const { data: allPosts } = useAsync(() => blogService.getAll(), []);

  usePageMeta(post?.title, post?.excerpt);

  if (isLoading) {
    return (
      <section className="container-cafe py-24">
        <GridSkeleton count={1} />
      </section>
    );
  }

  if (isError) {
    return (
      <section className="container-cafe py-24">
        <ErrorState message={error} onRetry={refetch} />
      </section>
    );
  }

  if (!post) return <NotFound />;

  const related = (allPosts || []).filter((p) => p.id !== post.id).slice(0, 2);

  return (
    <article>
      <div className="container-cafe pt-8">
        <Breadcrumb items={[{ label: 'Blog', path: '/blog' }, { label: post.title }]} />
      </div>

      <header className="container-cafe mx-auto max-w-3xl py-10 text-center">
        <span className="eyebrow justify-center">{post.category}</span>
        <h1 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">{post.title}</h1>
        <div className="mt-4 flex items-center justify-center gap-3 text-sm text-espresso-400">
          <span>{post.author}</span>
          <span>&middot;</span>
          <span>{formatDate(post.date)}</span>
          <span>&middot;</span>
          <span className="flex items-center gap-1">
            <FaRegClock size={11} /> {post.readTime} min read
          </span>
        </div>
      </header>

      <div className="container-cafe mx-auto max-w-4xl">
        <img src={post.image} alt={post.title} className="aspect-video w-full rounded-4xl object-cover shadow-soft" />
      </div>

      <div className="container-cafe mx-auto max-w-2xl py-12">
        <div className="prose-cafe space-y-5 text-espresso-600">
          {post.content.split('\n\n').map((para, i) => (
            <p key={i} className="leading-relaxed">{para}</p>
          ))}
        </div>

        <div className="mt-10 flex items-center justify-between border-t border-espresso-700/10 pt-6">
          <Button as={Link} to="/blog" variant="secondary" icon={FaArrowLeft} iconPosition="left">
            Back to Blog
          </Button>
          <div className="flex items-center gap-2">
            <span className="text-xs uppercase tracking-wide text-espresso-300">Share</span>
            {[FaFacebookF, FaTwitter, FaLinkedinIn].map((Icon, i) => (
              <button
                key={i}
                aria-label="Share"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-espresso-700/5 text-espresso-500 transition hover:bg-espresso-700 hover:text-cream"
              >
                <Icon size={13} />
              </button>
            ))}
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="bg-cream-deep/50 py-16">
          <div className="container-cafe">
            <h2 className="mb-8 font-display text-2xl font-semibold">More From the Journal</h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {related.map((p) => (
                <Link key={p.id} to={`/blog/${p.slug}`} className="card-surface group flex gap-4 p-4">
                  <img src={p.image} alt={p.title} loading="lazy" className="h-24 w-24 shrink-0 rounded-xl object-cover" />
                  <div>
                    <span className="eyebrow">{p.category}</span>
                    <h3 className="font-display font-semibold text-espresso-800 transition-colors group-hover:text-caramel">
                      {p.title}
                    </h3>
                    <p className="mt-1 text-xs text-espresso-400">{formatDate(p.date)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
