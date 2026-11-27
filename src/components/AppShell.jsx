"use client";

import { usePathname } from 'next/navigation';
import Footer from './Footer';
import Navbar from './Navbar';
import { AuthProvider } from '../context/AuthContext';

export default function AppShell({ children }) {
  const pathname = usePathname();
  const hideNavigation = pathname === '/auth' || pathname === '/ecommerce';
  const hideFooter = hideNavigation || pathname === '/contact';

  return (
    <AuthProvider>
      {!hideNavigation && <Navbar />}
      <main id="main-content" className={hideNavigation ? 'site-main site-main--full' : 'site-main'}>
        {children}
      </main>
      {!hideFooter && <Footer />}
    </AuthProvider>
  );
}
