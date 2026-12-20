tsx
import type { Metadata, Viewport } from 'next';
import './globals.css';

const title = 'Obed Ur Rahman | Data Scientist & ML Engineer';
const description =
  'Data scientist and ML engineer in New York. RAG, LLM agents, model evaluation, NLP and data pipelines.';

export const metadata: Metadata = {
  metadataBase: new URL('https://obed-data-science-portfolio.vercel.app'),
  title,
  description,
  keywords: ['AI Engineer', 'Machine Learning Engineer', 'Data Scientist', 'RAG', 'LangGraph', 'LLM', 'MLOps', 'New York'],
  authors: [{ name: 'Obed Ur Rahman' }],
  openGraph: { title, description, type: 'profile', images: ['/obed-profile.jpeg'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/obed-profile.jpeg'] },
};

export const viewport: Viewport = { themeColor: '#fbfaf7' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
