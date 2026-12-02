import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import { PROFILE } from '@/data/jairo';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://jairo-curriculo.vercel.app';

export const viewport: Viewport = {
  themeColor: '#090B0E',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${PROFILE.name} — Pós-vendas Automotivo, Consultoria Comercial, Perícia e Planejamento | Bahia`,
  description:
    'Currículo executivo de Jairo Araujo Rocha em Vitória da Conquista (BA): mais de 30 anos em pós-vendas automotivo, consultoria comercial, perícia de sinistros e planejamento operacional.',
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'profile',
    locale: 'pt_BR',
    title: `${PROFILE.name} — Pós-vendas Automotivo, Consultoria Comercial, Perícia e Planejamento | Bahia`,
    description:
      'Mais de 30 anos na Bahia liderando pós-vendas em concessionárias, vendas técnicas de caminhões, perícia de sinistros e planejamento operacional.',
    firstName: 'Jairo',
    lastName: 'Araujo Rocha',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${PROFILE.name} — Pós-vendas Automotivo, Consultoria Comercial, Perícia e Planejamento`,
    description:
      'Currículo executivo em Vitória da Conquista (BA) com atuação em concessionárias Fiat, Ford Trucks, Volkswagen e GM, perícia de sinistros e planejamento.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${cormorant.variable} ${jakarta.variable}`}
    >
      <body>
        <a href="#conteudo-principal" className="skip-link">
          Ir para o conteúdo principal
        </a>
        {children}
      </body>
    </html>
  );
}
