import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'InsightBI Livros',
  description: 'Loja de livros digitais, revistas, cursos e materiais premium da InsightBI Solutions.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
