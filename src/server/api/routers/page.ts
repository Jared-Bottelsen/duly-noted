import { t } from '~/server/api/trpc';
import prisma from '~/server/db';
import { IPage } from '~/utils/contentTypes';

export const pageRouter = t.router({
  create: t.procedure.input(IPage.omit({folderId: true})).mutation(({ input }) => {
    return (
      prisma.page.create({
        data: {
          name: input.name,
          isFolder: input.isFolder,
          userId: input.userId
        }
      })
    )
  }),

  createChildPage: t.procedure.input(IPage.omit({userId: true})).mutation(({ input }) => {
    return (
      prisma.page.create({
        data: {
          name: input.name,
          isFolder: input.isFolder,
          folderId: input.folderId,
        }
      })
    )
  })
})
