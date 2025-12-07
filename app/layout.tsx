import './globals.css';
import { ReactNode } from 'react';

export const metadata = {
  title: 'CAPIT',
  description: 'Plug Baby Plug — CAPIT on Base',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
