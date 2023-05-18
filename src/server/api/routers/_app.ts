import { t } from "~/server/api/trpc";
import prisma from "~/server/db";
import { hello } from "./hello";

export const appRouter = t.router({
  hello
});

 export type AppRouter = typeof appRouter;
