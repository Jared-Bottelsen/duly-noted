import { t } from "~/server/api/trpc";
import { hello } from "./hello";
import { folderRouter } from "~/server/api/routers/folder";

export const appRouter = t.router({
  hello,
  folderRouter,
});

 export type AppRouter = typeof appRouter;
