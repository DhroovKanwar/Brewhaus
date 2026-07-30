import { FaInstagram } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { galleryImages } from '../../data/gallery';
import { SITE } from '../../constants/site';

export default function InstagramFeed() {
  const shots = galleryImages.slice(3, 11);

  return (
    <section className="py-20">
      <div className="container-cafe mb-10 flex flex-col items-center gap-2 text-center">
        <span className="eyebrow">
          <FaInstagram /> @brewhausandco
        </span>
        <h2 className="font-display text-3xl font-semibold sm:text-4xl">Follow Along</h2>
      </div>
      <div className="relative overflow-hidden">
        <motion.div
          className="flex w-max gap-3 px-3"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
        >
          {[...shots, ...shots].map((img, i) => (
            <a
              key={`${img.id}-${i}`}
              href={SITE.social.instagram}
              target="_blank"
              rel="noreferrer"
              className="group relative h-40 w-40 shrink-0 overflow-hidden rounded-2xl sm:h-48 sm:w-48"
            >
              <img src={img.src} alt={img.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 flex items-center justify-center bg-espresso-900/0 opacity-0 transition group-hover:bg-espresso-900/40 group-hover:opacity-100">
                <FaInstagram className="text-cream" size={20} />
              </div>
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
