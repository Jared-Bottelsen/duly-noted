import { DefaultSession } from "next-auth";
import NextAuth from "next-auth"
import GoogleProvider from "next-auth/providers/google"
import { PrismaAdapter } from "@next-auth/prisma-adapter"
import prisma from "~/server/db";

interface UserSession extends DefaultSession{
    id: string,
}

export const authOptions = {
    adapter: PrismaAdapter(prisma),
    secret: process.env.NEXTAUTH_SECRET,
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID as string,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
        }),
    ],
        callbacks: {
            session: async ({ session, user }) => {
                if (session?.user) {
                    session.user.id = user.id;
                }
                return session;
            },
        },
    pages: {
        signIn: "/signin",
    },
}
export default NextAuth(authOptions)
