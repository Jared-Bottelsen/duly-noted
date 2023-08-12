import { GetServerSidePropsContext, InferGetServerSidePropsType } from "next";
import { getServerSession } from "next-auth";
import { authOptions } from "../../api/auth/[...nextauth]";
import Editor  from '~/components/editor/editor';

export default function Page(props: InferGetServerSidePropsType<typeof getServerSideProps>) {
    return (
            <>
                <Editor></Editor>
            </>
        )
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