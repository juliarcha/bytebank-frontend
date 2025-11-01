import type { Metadata } from 'next';
import { League_Spartan } from 'next/font/google';
import './globals.css';
import { TransactionsProvider } from '@/context/TransactionsContext';
import { LayoutClient } from './components/layout/LayoutClient';

const leagueSpartan = League_Spartan({
  subsets: ['latin'],
  variable: '--font-league-spartan',
});

export const metadata: Metadata = {
  title: 'ByteBank'
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={leagueSpartan.variable}>
      <body className="bg-brand-background">
        <TransactionsProvider>
          <LayoutClient>
            {children}
          </LayoutClient>
        </TransactionsProvider>
      </body>
    </html>
  );
}