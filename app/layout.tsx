import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title:'Obed Ur Rahman | Data Scientist', description:'Senior Data Scientist specializing in machine learning, NLP and generative AI (LLMs, RAG), healthcare AI, financial risk and forecasting.' };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html> }
