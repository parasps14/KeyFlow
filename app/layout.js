import './globals.css';
export const metadata = {title: 'KeyFlow – Touch Typing Trainer', description: 'Typing test, touch-typing lessons and typing games.'};
export default function RootLayout({children}) {
  return <html lang="en" data-theme="dark" suppressHydrationWarning><body>{children}</body></html>;
}
