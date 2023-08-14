import { t } from "~/server/api/trpc";
import { folderRouter  } from "~/server/api/routers/folder";
import { userRouter } from "./user";
import { pageRouter } from "./page";

export const appRouter = t.router({
    folder: folderRouter,
    page: pageRouter,
    user: userRouter
});

 export type AppRouter = typeof appRouter;
 export const RealRouter = appRouter;
