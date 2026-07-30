import { usePageMeta } from '../hooks/usePageMeta';
import Hero from '../components/home/Hero';
import FeaturedCoffee from '../components/home/FeaturedCoffee';
import PopularMenu from '../components/home/PopularMenu';
import SpecialOffers from '../components/home/SpecialOffers';
import OurStory from '../components/home/OurStory';
import WhyChooseUs from '../components/home/WhyChooseUs';
import GalleryPreview from '../components/home/GalleryPreview';
import TestimonialsSection from '../components/home/TestimonialsSection';
import ReservationCTA from '../components/home/ReservationCTA';
import LatestBlogs from '../components/home/LatestBlogs';
import InstagramFeed from '../components/home/InstagramFeed';
import Newsletter from '../components/home/Newsletter';

export default function Home() {
  usePageMeta(
    undefined,
    'Brewhaus & Co. — a modern specialty coffee house serving thoughtfully sourced coffee, tea, and all-day comfort food.'
  );

  return (
    <>
      <Hero />
      <FeaturedCoffee />
      <PopularMenu />
      <SpecialOffers />
      <OurStory />
      <WhyChooseUs />
      <GalleryPreview />
      <TestimonialsSection />
      <ReservationCTA />
      <LatestBlogs />
      <InstagramFeed />
      <Newsletter />
    </>
  );
}
