import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Момчил Миков · коуч",
  description: "Коучинг, тестове за самопознание и влог на Момчил Миков.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bg">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Unbounded:wght@600;800&family=Inter:wght@400;600;700&display=swap"
        />
      </head>
      <body>
        <header className="top">
          <div className="wrap">
            <Link href="/" className="logo">
              Момчил Миков <b>·</b> коуч
            </Link>
            <nav>
              <Link href="/testove/koleloto">Тест</Link>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="foot">
          <div className="wrap">© 2026 Момчил Миков</div>
        </footer>
      </body>
    </html>
  );
}
