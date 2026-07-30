import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';
import ScrollToTopOnRouteChange from '../components/ScrollToTopOnRouteChange';

export default function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTopOnRouteChange />
      <Navbar />
      <main className="flex-1 pt-20">
        <Outlet />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
