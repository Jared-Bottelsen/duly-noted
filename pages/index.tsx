import NavWrapper from '../components/navbar/nav-wrapper';
import Header from '../components/header/header';
import { GetServerSidePropsContext, InferGetServerSidePropsType } from 'next';
import prisma from '../lib/prisma';

export default function Home({ userSession }: InferGetServerSidePropsType<typeof getServerSideProps>) {
  if (userSession) {
    return (
      <>
        <div className='bg-cream h-screen'>
          <nav className='absolute'>
            <NavWrapper />
          </nav>
          <Header user={userSession}></Header>
        </div>
      </>
    )
  }
}

export async function getServerSideProps(context: GetServerSidePropsContext) {
  const browserSession = context.req.cookies['next-auth.session-token'];
  const session = await prisma.session.findFirst({
    where: {
      sessionToken: browserSession
    }
  })
  const user = await prisma.user.findFirst({
    where: {
      id: session?.userId
    }
  })

  if (!session) {
    await prisma.user.delete({
      where: {
        id: user?.id
      }
    })
    return {
      redirect: { destination: "/signin"}
    }
  } 

  return {
    props: {
      userSession: user
    }
  }
}
