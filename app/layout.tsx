import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Glitool — AI coding assistant in your terminal',
  description: 'A senior dev in your terminal, free to start. 8 specialized AI agents for debugging, planning, refactoring, and more.',
  openGraph: {
    title: 'Glitool — AI coding assistant in your terminal',
    description: 'A senior dev in your terminal, free to start.',
    url: 'https://glit.in',
    siteName: 'Glitool',
    type: 'website',
  },
};



export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
