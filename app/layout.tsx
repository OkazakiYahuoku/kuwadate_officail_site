import './globals.css';
import type { Metadata } from 'next';
import { Inter, Noto_Sans_JP } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });
const notoSansJP = Noto_Sans_JP({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-noto-sans-jp'
});

export const metadata: Metadata = {
  title: 'そうじゃチャレンジラボ KUWADATE | 岡山県総社市の学習型コミュニティ',
  description: '岡山県総社市の学習型コミュニティ「そうじゃチャレンジラボ KUWADATE」の公式サイト。共に学び、共に成長する場所です。',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body className={`${inter.className} ${notoSansJP.variable}`}>{children}</body>
    </html>
  );
}