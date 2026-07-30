import { useParams, Link } from 'react-router-dom';
import { FaCheckCircle, FaTimesCircle, FaLeaf, FaArrowLeft } from 'react-icons/fa';
import { usePageMeta } from '../hooks/usePageMeta';
import { useAsync } from '../hooks/useAsync';
import { menuService } from '../services/menuService';
import Breadcrumb from '../components/Breadcrumb';
import RatingStars from '../components/RatingStars';
import Badge from '../components/Badge';
import Button from '../components/Button';
import MenuCard from '../components/MenuCard';
import { formatPrice } from '../utils/formatters';
import { GridSkeleton } from '../components/LoadingSkeleton';
import { ErrorState } from '../components/StateMessage';
import NotFound from './NotFound';

export default function MenuDetails() {
  const { slug } = useParams();
  const { data: item, isLoading, isError, error, refetch } = useAsync(
    () => menuService.getBySlug(slug),
    [slug]
  );
  const { data: related } = useAsync(
    () => (item ? menuService.getByCategory(item.category) : Promise.resolve([])),
    [item?.category]
  );

  usePageMeta(item?.title, item?.description);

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

  if (!item) return <NotFound />;

  const others = (related || []).filter((r) => r.id !== item.id).slice(0, 3);

  return (
    <>
      <div className="container-cafe pt-8">
        <Breadcrumb items={[{ label: 'Menu', path: '/menu' }, { label: item.title }]} />
      </div>

      <section className="container-cafe grid grid-cols-1 gap-12 py-10 lg:grid-cols-2 lg:py-16">
        <div className="overflow-hidden rounded-4xl shadow-soft">
          <img src={item.image} alt={item.title} className="h-full w-full max-h-[520px] object-cover" />
        </div>

        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="espresso">{item.category}</Badge>
            {item.featured && <Badge variant="gold">Featured</Badge>}
            {item.availability ? (
              <Badge variant="success">
                <FaCheckCircle size={10} /> In stock
              </Badge>
            ) : (
              <Badge variant="danger">
                <FaTimesCircle size={10} /> Sold out
              </Badge>
            )}
          </div>

          <h1 className="font-display text-3xl font-semibold sm:text-4xl">{item.title}</h1>
          <RatingStars rating={item.rating} showValue />
          <p className="text-espresso-400">{item.description}</p>
          <p className="font-mono text-3xl font-semibold text-caramel">{formatPrice(item.price)}</p>

          <div>
            <h3 className="mb-3 flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-wide text-espresso-600">
              <FaLeaf className="text-caramel" size={12} /> Ingredients
            </h3>
            <div className="flex flex-wrap gap-2">
              {item.ingredients.map((ing) => (
                <span key={ing} className="rounded-full bg-espresso-700/5 px-3 py-1.5 text-xs text-espresso-500">
                  {ing}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-4">
            <Button as={Link} to="/reservation">Reserve a Table to Try It</Button>
            <Button as={Link} to="/menu" variant="secondary" icon={FaArrowLeft} iconPosition="left">
              Back to Menu
            </Button>
          </div>
        </div>
      </section>

      {others.length > 0 && (
        <section className="bg-cream-deep/50 py-16">
          <div className="container-cafe">
            <h2 className="mb-8 font-display text-2xl font-semibold">You Might Also Like</h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((rel, i) => (
                <MenuCard key={rel.id} item={rel} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
