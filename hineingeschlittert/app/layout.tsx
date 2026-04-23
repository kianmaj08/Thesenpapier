import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Nur hineingeschlittert? | Deutschland und der Erste Weltkrieg 1914 – 1918',
  description:
    'Erklärvideo-Projekt zur Leitfrage: Ist Deutschland bewusst in den Ersten Weltkrieg eingetreten oder nur hineingeschlittert? Qualifikationsphase Geschichte.',
  authors: [{ name: 'Mark, Danush, Till, Simon, Kian' }],
  openGraph: {
    title: 'Nur hineingeschlittert?',
    description: 'Deutschland und der Erste Weltkrieg 1914 – 1918',
    type: 'article',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
