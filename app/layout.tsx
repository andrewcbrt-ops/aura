import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AURA 60 | Bespoke 60ft Tiny Homes & Architectural Living',
  description: 'Production-ready e-commerce store & configurator for bespoke 60ft architectural tiny homes. Real-time model builder, interactive floor plan, and technical deployment guide.',
  openGraph: {
    title: 'AURA 60 | Bespoke 60ft Tiny Homes',
    description: 'Production-ready e-commerce store & configurator for bespoke 60ft architectural tiny homes.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AURA 60 | Bespoke 60ft Tiny Homes',
    description: 'Production-ready e-commerce store & configurator for bespoke 60ft architectural tiny homes.',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="min-h-screen bg-[#0A0A0A] text-zinc-100 antialiased selection:bg-amber-500/20 selection:text-amber-200" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
