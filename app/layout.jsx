import '../styles/globals.css';

export const metadata = {
  title: 'Ukraine Situation Board',
  description: 'Public-source OSINT aggregation and SITREP dashboard MVP',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pl">
      <head>
        <meta name="theme-color" content="#09090b" />
      </head>
      <body className="min-h-screen bg-zinc-950 text-white antialiased">
        {children}
      </body>
    </html>
  );
}
