import Head from 'next/head';

export default function MyApp({ Component, pageProps }) {
  return (
    <>
      <Head>
        <title>Sparkling Home Services | Professional House Cleaning in Lindale, TX</title>
        <meta name="description" content="Book professional house cleaning services in Lindale and East Texas. One-time deep cleaning, standard cleaning, and move-in/move-out services." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#2563eb" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <style jsx global>{`
        * {
          --color-background-primary: white;
          --color-background-secondary: #f9fafb;
          --color-text-primary: #111827;
          --color-text-secondary: #6b7280;
          --color-border-tertiary: rgba(0, 0, 0, 0.15);
          --border-radius-md: 8px;
          --border-radius-lg: 12px;
          --font-sans: -apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Oxygen", "Ubuntu", "Cantarell", "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif;
          --font-mono: "SF Mono", Monaco, "Cascadia Code", "Roboto Mono", Consolas, "Courier New", monospace;
        }
        
        @media (prefers-color-scheme: dark) {
          * {
            --color-background-primary: #1a1a1a;
            --color-background-secondary: #262626;
            --color-text-primary: #f5f5f5;
            --color-text-secondary: #a0a0a0;
            --color-border-tertiary: rgba(255, 255, 255, 0.15);
          }
        }

        body {
          margin: 0;
          padding: 0;
          font-family: var(--font-sans);
          background-color: var(--color-background-primary);
          color: var(--color-text-primary);
        }

        html, body {
          margin: 0;
          padding: 0;
          height: 100%;
        }
      `}</style>
      <Component {...pageProps} />
    </>
  );
}
