import { authOptions } from '../api/auth/[...nextauth]';
import { FaGithub } from "react-icons/fa";
import { getProviders, signIn } from 'next-auth/react';
import { getServerSession } from 'next-auth/next';
import { GetServerSidePropsContext, InferGetServerSidePropsType } from 'next';
import Image from 'next/image';
import { useMediaQuery, useTheme } from '@mui/material';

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
            <main className='h-screen bg-light-shade'>
                {/* <Image src="/paper-bg.jpg" fill sizes='100vw' alt='paper-background'></Image> */}
                <div className='absolute'>
                </div>
                <div className='flex justify-center items-center h-full'>
                    <section className='glass-bg-border'>
                            <div className="absolute w-full">
                                <div className='w-full pt-8 flex justify-center'>
                                    <Image src="/Duly-Noted-logo.svg" height={1} width={300} alt='duly noted logo'></Image>
                                </div>
                            </div>
                            <div className='flex flex-col gap-2 justify-center items-center my-auto relative'>
                                {Object.values(providers as any).map((provider: ProviderInfo) => {
                                    return (
                                        <button key={provider.name} onClick={() => signIn(provider.id)}>
                                            <Image
                                                src="/google-button.png"
                                                height="250"
                                                width={"275"}
                                                alt="signin with Google"
                                            ></Image>
                                        </button>
                                    );
                                })}
                                <button className='github-button text-light-shade text-xl font-bold'>
                                    <FaGithub className='text-3xl m-auto' />
                                    <span className='mr-auto'>Sign in With Github</span>
                                </button>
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
