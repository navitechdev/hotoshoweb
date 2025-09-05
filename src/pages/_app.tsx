import type { AppProps } from 'next/app';
import { HelmetProvider } from 'react-helmet-async';
import { useRouter } from 'next/router';
import Head from 'next/head';
import '../index.css';

function MyApp({ Component, pageProps }: AppProps) {
  const router = useRouter();
  
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta charSet="utf-8" />
      </Head>
      <HelmetProvider>
        <Component {...pageProps} key={router.asPath} />
      </HelmetProvider>
    </>
  );
}

export default MyApp;
