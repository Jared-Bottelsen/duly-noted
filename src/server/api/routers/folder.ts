import { IFolder } from "~/utils/contentTypes";
import { t } from "~/server/api/trpc";
import prisma from "~/server/db";

export const folderRouter  = t.router({
  create: t.procedure.input(IFolder).mutation(({ input }) => {
    return (
      prisma.folder.create({
        data: {
          name: input.name,
          isFolder: input.isFolder,
          userId: input.userId
        }
      })
    )
  }),

  createChildFolder: t.procedure.input(IFolder).mutation(({ input }) => {
    return (
      prisma.folder.update({
        where: {
          id: input.id,
        },
        data: {
          folders: {
            create: {
              name: input.name,
              isFolder: input.isFolder,
            }
          }          
        }
      })
    )
  }),
})
