import type { ReactNode } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import BackToTop from './BackToTop';
import WhatsAppButton from './WhatsAppButton';
import PageTransition from './PageTransition';

export default function Layout({ children }: { children?: ReactNode }) {
  return (
    <div className="min-h-screen bg-ink-950">
      <Navbar />
      <PageTransition>{children || <Outlet />}</PageTransition>
      <Footer />
      <BackToTop />
      <WhatsAppButton />
    </div>
  );
}
