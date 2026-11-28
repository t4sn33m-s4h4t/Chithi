import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Chithi — The Analog Social Network',
  description: 'Hand-delivered letters for all of Bangladesh. Design your own letter or pick a template, customise it, and we deliver it by hand.',
  icons: { icon: '/favicon.svg' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <a className="logo" href="/">✉ Chithi <span>চিঠি</span></a>
          <nav>
            <a href="/">Home</a>
            <a href="/studio">Letter Studio</a>
            <a href="/track">Track Order</a>
            <a href="/admin">Admin</a>
          </nav>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <p>Chithi — The Analog Social Network · Hand-delivered across all 64 districts of Bangladesh · bKash · Nagad · Cash on Delivery</p>
          <p>চিঠি — হাতে লেখা চিঠি, হাতে পৌঁছে দেওয়া।</p>
        </footer>
      </body>
    </html>
  );
}
