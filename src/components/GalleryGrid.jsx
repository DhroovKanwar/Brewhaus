import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaExpand } from 'react-icons/fa';
import Modal from './Modal';

export default function GalleryGrid({ images }) {
  const [active, setActive] = useState(null);

  return (
    <>
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
        {images.map((img, i) => (
          <motion.button
            key={img.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4, delay: (i % 6) * 0.05 }}
            onClick={() => setActive(img)}
            className="group relative block w-full overflow-hidden rounded-2xl shadow-card"
          >
            <img src={img.src} alt={img.alt} loading="lazy" className="w-full object-cover transition-transform duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 flex items-center justify-center bg-espresso-900/0 opacity-0 transition-all duration-300 group-hover:bg-espresso-900/30 group-hover:opacity-100">
              <FaExpand className="text-cream" />
            </div>
          </motion.button>
        ))}
      </div>

      <Modal isOpen={!!active} onClose={() => setActive(null)} size="lg">
        {active && (
          <div>
            <img src={active.src} alt={active.alt} className="max-h-[70vh] w-full rounded-2xl object-cover" />
            <p className="mt-4 text-sm text-espresso-400">{active.alt}</p>
          </div>
        )}
      </Modal>
    </>
  );
}
