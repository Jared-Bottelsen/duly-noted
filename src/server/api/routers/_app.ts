import { t } from "~/server/api/trpc";
import { folderRouter } from "~/server/api/routers/folder";

export const appRouter = t.router({
  folder: folderRouter,
});

 export type AppRouter = typeof appRouter;
