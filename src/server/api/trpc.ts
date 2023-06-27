import { inferAsyncReturnType } from "@trpc/server";
import { NextApiRequest, NextApiResponse } from "next";
import { initTRPC } from "@trpc/server";
import superjson from "superjson";

export function createContext({
    req,
    res,
}: {
    req: NextApiRequest;
    res: NextApiResponse;
    }) {
        return { req, res };
}

export type Context = inferAsyncReturnType<typeof createContext>;

export const t = initTRPC.context<Context>().create({
    transformer: superjson,
});

