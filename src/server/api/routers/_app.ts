import { t } from "~/server/api/trpc";
import { folderRouter  } from "~/server/api/routers/folder";
import { userRouter } from "./user";

export const appRouter = t.router({
  folder: folderRouter,
  user: userRouter
});

 export type AppRouter = typeof appRouter;
