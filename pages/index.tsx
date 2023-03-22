import NavWrapper from '../components/navbar/nav-wrapper';
import Header from '../components/header/header';
import { GetServerSidePropsContext } from 'next';
import { getServerSession } from 'next-auth';
import { authOptions } from './api/auth/[...nextauth]';

export default function Home({ userSession }) {
  if (userSession) {
    return (
      <>
        <div className='bg-light-teal h-screen'>
          <nav className='absolute'>
            <NavWrapper />
          </nav>
          <Header user={userSession?.user}></Header>
        </div>
      </>
    )
  }
}

export async function getServerSideProps(context: GetServerSidePropsContext) {
  const { req, res } = context;
  const session = await getServerSession(req, res, authOptions);

  if (!session) {
    return {
      redirect: { destination: "/signin"}
    }
  } 

  return {
    props: {
      userSession: session
    }
  }
}
