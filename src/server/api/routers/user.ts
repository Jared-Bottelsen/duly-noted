import { IFolder } from "~/utils/contentTypes";
import { t } from "~/server/api/trpc";
import prisma from "~/server/db";

export const userRouter  = t.router({
  createFolder: t.procedure.input(IFolder).query(
     ({ input }) => {
      return (
         prisma.user.update({
          where: {
            id: input.userId
          },
          data: {
            folders: {
              create: {
                name: input.name,
                isFolder: input.isFolder
              }
            }
          }
        })
      )
    })
}) 
