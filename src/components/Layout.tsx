'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { AppProvider } from '@/lib/store';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <AppProvider>
      <Header />
      <main>{children}</main>
      <Footer />
    </AppProvider>
  );
}
