import { getProviders, signIn, getCsrfToken } from 'next-auth/react';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '../api/auth/[...nextauth]';
import { GetServerSidePropsContext } from 'next';

interface ProviderInfo {
  callbackUrl: string,
  id: string,
  name: string,
  signinUrl: string,
  type: string
}

function Signin({ providers }) {
  return (
    <>
      <main className='flex h-screen justify-center items-center bg-light-teal'>
        <section className='flex justify-center items-center p-56 bg-dark-shade'>
          <div className='flex justify-center p-4 w-56 border-2 border-main'>
            {Object.values(providers).map((provider: ProviderInfo) => {
              return (
                <div key={provider.name}>
                  <button onClick={() => signIn(provider.id)} className="text-light-shade">
                    Sign in with {provider.name}
                  </button>
                </div>
              );
            })}
          </div>    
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
      redirect: { destination: "/" },
    };
  }

  return {
    props: {
      providers: await getProviders(),
    },
  };
}