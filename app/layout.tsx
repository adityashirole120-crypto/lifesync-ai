import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'LifeSync AI — Proactive Engagement',
  description: 'An Agentic AI relationship manager that predicts customer needs and engages before they ask.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Sora:wght@500;600;700&family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body">{children}</body>
    </html>
  );
}
