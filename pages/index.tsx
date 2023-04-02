import { authOptions } from './api/auth/[...nextauth]';
import { getServerSession } from 'next-auth';
import { GetServerSidePropsContext, InferGetServerSidePropsType } from 'next';

export default function Home(props: InferGetServerSidePropsType<typeof getServerSideProps>) {
  return
}

export async function getServerSideProps(context: GetServerSidePropsContext) {
  const userSession = await getServerSession(context.req, context.res, authOptions);

  if (!userSession) {
    return {
      redirect: { destination: "/sign-in"}
    }
  } else {
    return {
      redirect: { destination: `/users/${userSession.user?.name?.replace(/ /g, '_')}`}
    }
  } 
}
