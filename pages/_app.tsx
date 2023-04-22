import type { AppProps, AppContext } from 'next/app'
import { SessionProvider } from 'next-auth/react'
import '../styles/globals.scss';
import Layout from '../components/layout';
import App from 'next/app';

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <SessionProvider session={pageProps.userSession}>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </SessionProvider>
  )
  
}

MyApp.getInitialProps = async (context: AppContext) => {
  const ctx = App.getInitialProps(context);
  return {
    ...ctx,
  }
}