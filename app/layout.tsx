import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Rodnoy Avtomoyka — Xizmatlar kalkulyatori',
  description: 'Avtomobil parvarishi xizmatlarini tanlang va jami narxni hisoblang.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="uz"><body>{children}</body></html>;
}
