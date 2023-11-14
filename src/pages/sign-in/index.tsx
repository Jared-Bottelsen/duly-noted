import { getProviders, signIn } from 'next-auth/react';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '../api/auth/[...nextauth]';
import { useMediaQuery, useTheme } from '@mui/material';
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
    const theme = useTheme();
    const mobile = useMediaQuery(theme.breakpoints.down('md'));

    return (
        <>
            <main className='bg-dark-accent h-screen'>
                <Image src="/paper-bg.jpg" fill sizes='100vw' alt='paper-background'></Image>
                <div className='fixed md:-left-24 md:-top-4'>
                    <Image src="/D.png" height={300} width={600} alt='duly noted logo'></Image>
                </div>
                <div className='flex justify-center items-center h-full'>
                    <section className='glass-bg-border'>
                            <div className='text-center w-full pt-3 absolute'>
                                <h2 className='font-thin text-5xl underline'>Sign In</h2>
                            </div>
                            <div className='flex justify-center items-center my-auto relative'>
                                {Object.values(providers as any).map((provider: ProviderInfo) => {
                                    return (
                                        <button key={provider.name} onClick={() => signIn(provider.id)}>
                                            <Image
                                                src="/google-button.png"
                                                height="250"
                                                width={mobile ? "250" : "275"}
                                                alt="signin with Google"
                                            ></Image>

                                        </button>
                                    );
                                })}
                            </div>
                    </section>
                </div>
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
