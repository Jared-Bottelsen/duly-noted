import { createContext } from "~/server/api/trpc";
import  { appRouter } from "~/server/api/routers/_app";
import { createNextApiHandler } from "@trpc/server/adapters/next";

export default createNextApiHandler({
    router: appRouter,
    createContext
})
