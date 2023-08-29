import { createServerSideHelpers } from "@trpc/react-query/server";
import { GetServerSidePropsContext, InferGetServerSidePropsType } from "next";
import { getServerSession } from "next-auth";
import { authOptions } from "../../api/auth/[...nextauth]";
import Editor  from '~/components/editor/editor';
import { RealRouter } from '~/server/api/routers/_app';
import superjson from 'superjson';
import { trpc } from "~/utils/trpc";
import { useUserContext } from "~/hooks/userContext";

export default function Page(props: InferGetServerSidePropsType<typeof getServerSideProps>) {
    const { pid } = props;

    const pageQuery = trpc.page.getPage.useQuery(pid as string);
    
    const { data: page } = pageQuery;

    const { currentUser} = useUserContext();

    return (
            <>
                {
                    !currentUser &&
                        <div className="h-screen flex justify-center mt-20">
                            <div className="flex flex-col items-center">
                                <h1 className="text-4xl text-dark-shade">Loading...</h1>
                            </div>
                        </div>
                }
                {
                    currentUser &&
                        <div className="h-screen">
                            <Editor page={page} content={page?.content}></Editor>
                        </div>
                }

            </>
        )
    }

export async function getServerSideProps(context: GetServerSidePropsContext) {
    const userSession = await getServerSession(context.req, context.res, authOptions);

    const { pid } = context.query;

    const helper = createServerSideHelpers({
        router: RealRouter,
        ctx: context as any,
        transformer: superjson,    
    });
  

    if (!userSession) {
        return {
            redirect: { destination: "/sign-in"}
        }
    };

    await helper.page.getPage.prefetch(pid as string);

    return {
        props: {
            userSession: userSession,
            trpcState: helper.dehydrate(),
            pid: pid
        }
    }
}