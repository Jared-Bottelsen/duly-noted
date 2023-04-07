import { GetServerSidePropsContext } from "next";
import { getServerSession } from "next-auth";
import { authOptions } from "../../api/auth/[...nextauth]";

export default function Page() {
  return (
    <h1>Some Test Text for this Route</h1>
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