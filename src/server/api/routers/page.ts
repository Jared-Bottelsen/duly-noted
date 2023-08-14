import { IContentNameUpdateBody, IPage } from '~/utils/contentTypes';
import prisma from '~/server/db';
import { t } from '~/server/api/trpc';
import { z } from 'zod';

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
    }),

    deletePage: t.procedure.input(z.string()).mutation(({ input }) => {
        return (
            prisma.page.delete({
                where: {
                id: input
                }
            })
        )
    }),

    renamePage: t.procedure.input(IContentNameUpdateBody).mutation(({ input }) => {
        return (
            prisma.page.update({
                where: {
                    id: input.id
                },
                data: {
                    name: input.name,
                }
            })
        )
    }),

    getPage: t.procedure.input(z.string()).query(({ input }) => {
        return (
            prisma.page.findUnique({
                where: {
                    id: input 
                }
            })
        )
    }),
})
