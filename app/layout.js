import './globals.css';

const SITE = 'https://keyflow-nine-rouge.vercel.app';   // change this if you add a custom domain
const title = 'KeyFlow – Free Typing Speed Test';
const description = 'Free online typing speed test, touch typing lessons, C and C++ coding practice and typing games. Track your WPM and accuracy.';

export const metadata = {
  metadataBase: new URL(SITE),
  title,
  description,
  keywords: ['typing test', 'touch typing', 'typing speed test', 'WPM test', 'learn typing', 'typing games', 'code typing practice', 'c programming typing by parash sharki','keyflow typing test by parash sharki'],
  alternates: {canonical: '/'},
  robots: {index: true, follow: true},
  openGraph: {title, description, url: '/', siteName: 'KeyFlow', type: 'website'}
};

export default function RootLayout({children}) {
  return <html lang="en" data-theme="dark" suppressHydrationWarning><body>{children}</body></html>;
}
