import { IFolder } from "~/utils/contentTypes";
import { t } from "~/server/api/trpc";
import { Prisma, type Folder } from "@prisma/client";
import prisma from "~/server/db";

export const folderRouter = t.router({
  create: t.procedure.input(IFolder).query(
    async ({ input }) => {
      return (
        await prisma.folder.create({
          data: {
            name: input.name,
            isFolder: true,
            parentId: input.parentId,
            children: input.children
          }
        })
      ) as Folder
    })
})
