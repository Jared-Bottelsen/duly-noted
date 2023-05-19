import { Folder } from "~/components/content/contentTypes";
import { t } from "~/server/api/trpc";

export const folderRouter = t.router({
  create: t.procedure.input(Folder).query(
    ({ input }) => {
      return {
        data: input
      }
    })
})
