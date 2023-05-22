import { z } from "zod";
import { t } from "~/server/api/trpc";
import prisma from "~/server/db";
export const userRouter = t.router({
  get: t.procedure.input(z.string()).query(({ input }) => {
    return (
      prisma.user.findFirst({
        where: {
          id: input  
        }
      })
    )
  }),

  getWithContent: t.procedure.input(z.string()).query(({ input }) => {
    return (
      prisma.user.findFirst({
        where: {
          id: input  
        },
        include: {
          folders: true,
          pages: true
        }
      })
    )
  })
})
