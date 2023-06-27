import { GetServerSidePropsContext } from "next";
import { getServerSession } from "next-auth";
import { authOptions } from "../../api/auth/[...nextauth]";
import { useRouter } from "next/router";

export default function Page() {
    const router = useRouter();
    return (
            <>
                <h1>Some Test Text for this Route</h1>
                <h2>{router.query.pid}</h2>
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