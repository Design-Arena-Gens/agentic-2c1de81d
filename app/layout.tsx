import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Cinematic VFX Pipeline Planner',
  description: 'Generate modular VFX scene breakdowns with technical parameters (Marathi + English).'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="app-container">
          <header className="header">
            <div className="brand">Cinematic VFX Pipeline</div>
            <div className="sub">Marathi + English ? Vercel-ready</div>
          </header>
          <main className="main">{children}</main>
          <footer className="footer">? {new Date().getFullYear()} VFX Director Toolkit</footer>
        </div>
      </body>
    </html>
  );
}
