import { authOptions } from './api/auth/[...nextauth]';
import { getServerSession } from 'next-auth';
import { GetServerSidePropsContext } from 'next';

export default function Home() {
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
            redirect: { destination: `/${userSession.user?.name?.replace(/ /g, '_')}`}
        }
    } 
}
