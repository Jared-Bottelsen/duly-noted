import { authOptions } from '../api/auth/[...nextauth]';
import { getServerSession } from 'next-auth';
import { GetServerSidePropsContext, InferGetServerSidePropsType } from 'next';
import Navigation from '../../components/navigation/navigation';

export default function Users({ userSession }: InferGetServerSidePropsType<typeof getServerSideProps>) {
  if (userSession) {
    return (
      <>
        <div className='bg-cream h-screen'>
          <nav className='absolute'>
            <Navigation user={userSession.user} />
          </nav>
        </div>
      </>
    )
  }
}

export async function getServerSideProps(context: GetServerSidePropsContext) {
  const userSession = await getServerSession(context.req, context.res, authOptions);

  if (!userSession) {
    return {
      redirect: { destination: "/sign-in"}
    }
  } 

  return {
    props: {
      userSession: userSession
    }
  }
}
