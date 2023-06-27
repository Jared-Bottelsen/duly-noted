import type { AppProps } from 'next/app'
import { SessionProvider } from 'next-auth/react'
import '../styles/globals.scss';
import Layout from '../components/layout';
import { trpc } from '~/utils/trpc';
import UserContext from '~/hooks/userContext';

const MyApp = ({ Component, pageProps }: AppProps) => {
    return (
        <SessionProvider session={pageProps.session}>
            <UserContext>
                <Layout>
                    <Component {...pageProps} />
                </Layout>
            </UserContext>
        </SessionProvider>
    )
}

export default trpc.withTRPC(MyApp);
