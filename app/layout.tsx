import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque } from 'next/font/google';
import KitLoader from '../components/KitLoader';
import { BASE, SITE_URL } from '../lib/base';
import './globals.css';

// The game's own typeface (ImpostorGame app/layout.tsx), with its width axis for the narrow headings.
const bricolage = Bricolage_Grotesque({
  variable: '--font-bricolage',
  subsets: ['latin'],
  axes: ['opsz', 'wdth'],
});

const title = 'Impostor, juego de grupo con un solo celular';
const description =
  'El juego del impostor para jugar en grupo pasando un solo celular: de 3 a 20 jugadores, 16 temáticas, cuatro tipos de pista, timer de debate y votación.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  icons: { icon: `${BASE}/icon.svg`, apple: `${BASE}/icon-192.png` },
  openGraph: {
    title,
    description,
    type: 'website',
    locale: 'es_AR',
    url: SITE_URL,
    images: [
      {
        url: `${SITE_URL}og.jpg`,
        width: 1200,
        height: 630,
        alt: 'Tres pantallas de Impostor: la carta cerrada, la carta del impostor y el final con los civiles ganadores.',
      },
    ],
  },
  twitter: { card: 'summary_large_image', title, description, images: [`${SITE_URL}og.jpg`] },
  other: { 'page-type': 'software', 'site-kind': 'gaming' },
};

export const viewport: Viewport = {
  themeColor: '#17130f',
};

// The taste kit's two head lines: the hero's words wait for motion.js (700ms at most),
// and a moment shows its finished state if its module is not up after 2.5 s.
const headLine =
  "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700);" +
  "document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" data-type="software" data-motion="" className={bricolage.variable} suppressHydrationWarning>
      <head>
        {/* The kit adds a pause button to every looping card and diagram; Loren asked for none. */}
        <style>{'.loop-pause{display:none!important}'}</style>
        <link rel="stylesheet" href={`${BASE}/assets/motion/motion.css`} />
        <script dangerouslySetInnerHTML={{ __html: headLine }} />
      </head>
      <body className="bg-night font-sans text-paper antialiased">
        {children}
        <KitLoader base={BASE} />
      </body>
    </html>
  );
}
