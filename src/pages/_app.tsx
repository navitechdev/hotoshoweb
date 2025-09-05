import type { AppProps } from 'next/app';
import { HelmetProvider } from 'react-helmet-async';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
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
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-grow pt-20">
            <Component {...pageProps} key={router.asPath} />
          </main>
          <Footer />
        </div>
      </HelmetProvider>
    </>
  );
}

export default MyApp;
