import { t } from "~/server/api/trpc";
import { userRouter } from "~/server/api/routers/user";

export const appRouter = t.router({
  user: userRouter,
});

 export type AppRouter = typeof appRouter;
