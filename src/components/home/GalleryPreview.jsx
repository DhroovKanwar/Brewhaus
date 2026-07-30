import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';
import { galleryImages } from '../../data/gallery';
import SectionTitle from '../SectionTitle';

export default function GalleryPreview() {
  const preview = galleryImages.slice(0, 6);

  return (
    <section className="container-cafe py-20">
      <SectionTitle eyebrow="A peek inside" title="Gallery" description="Moments from the counter, the kitchen, and the corner table." />
      <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {preview.map((img, i) => (
          <motion.div
            key={img.id}
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="aspect-square overflow-hidden rounded-2xl"
          >
            <img src={img.src} alt={img.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 hover:scale-110" />
          </motion.div>
        ))}
      </div>
      <div className="mt-10 flex justify-center">
        <Link to="/gallery" className="inline-flex items-center gap-2 text-sm font-semibold text-espresso-700 link-underline">
          View Full Gallery <FaArrowRight size={12} />
        </Link>
      </div>
    </section>
  );
}
