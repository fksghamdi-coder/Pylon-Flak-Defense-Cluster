import type { Metadata } from 'next';
import { Cairo, IBM_Plex_Sans_Arabic, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['600', '700', '800', '900'],
  variable: '--font-heading',
  display: 'swap',
});

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic', 'latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'منظومة أبراج الحصن للدفاع الجوي | مبادرة بحثية ومفهوم هندسي مقترح',
  description:
    'مبادرة بحثية ومفهوم هندسي مقترح غير رسمي لدراسة جدوى دمج منظومات الدفاع الجوي ثلاثية الأبراج مع البنية التحتية لخطوط الضغط العالي أو الصواري المخصصة مع أنظمة تخميد الصدمات وتشتيت الصواعق.',
  openGraph: {
    title: 'منظومة أبراج الحصن للدفاع الجوي | مبادرة بحثية ومفهوم هندسي مقترح',
    description:
      'مبادرة بحثية ومفهوم هندسي مقترح غير رسمي لدراسة جدوى دمج منظومات الدفاع الجوي ثلاثية الأبراج مع البنية التحتية لخطوط الضغط العالي أو الصواري المخصصة.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'منظومة أبراج الحصن للدفاع الجوي | مبادرة بحثية ومفهوم هندسي مقترح',
    description:
      'مبادرة بحثية ومفهوم هندسي مقترح غير رسمي لدراسة جدوى دمج منظومات الدفاع الجوي ثلاثية الأبراج مع البنية التحتية لخطوط الضغط العالي.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`dark scroll-smooth ${cairo.variable} ${ibmPlexArabic.variable} ${ibmPlexMono.variable}`}
    >
      <body
        className="bg-[#060B16] text-slate-100 antialiased selection:bg-emerald-500 selection:text-slate-950 min-h-screen"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
