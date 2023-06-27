import { getProviders, signIn } from 'next-auth/react';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '../api/auth/[...nextauth]';
import { GetServerSidePropsContext, InferGetServerSidePropsType } from 'next';
import Image from 'next/image';

interface ProviderInfo {
  callbackUrl: string,
  id: string,
  name: string,
  signinUrl: string,
  type: string
}

function Signin({ providers }: InferGetServerSidePropsType<typeof getServerSideProps>) {
    return (
        <>
            <main className='flex h-screen justify-center items-center bg-cream'>
                <section className='flex justify-center items-center px-12 py-48 md:p-56 glass-bg-border'>
                    {Object.values(providers as any).map((provider: ProviderInfo) => {
                        return (
                            <button key={provider.name} onClick={() => signIn(provider.id)}>
                                <Image src="/google-button.png" height="250" width="250" alt="signin with Google"></Image>
                            </button>
                        );
                    })}
                </section>
            </main>
        </>
    );
}

export default Signin;


export async function getServerSideProps(context: GetServerSidePropsContext) {
    const { req, res } = context;
    const session = await getServerSession(req, res, authOptions);

    if (session) {
        return {
            redirect: { destination: `/${session.user?.name?.replace(/ /g, '_')}`}
        };
    }

    return {
        props: {
            providers: await getProviders(),
        },
    };
}
