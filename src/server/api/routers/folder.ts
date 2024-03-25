import { IFolder, IContentNameUpdateBody } from "~/utils/contentTypes";
import prisma from "~/server/db";
import { t } from "~/server/api/trpc";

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

    renameFolder: t.procedure.input(IContentNameUpdateBody).mutation(({ input }) => {
        return (
            prisma.folder.update({
                where: {
                    id: input.id
                },
                data: {
                    name: input.name
                }
            })
        )
    }),

    deleteFolder: t.procedure.input(IFolder.pick({id: true})).mutation(({ input }) => {
        return (
            prisma.folder.delete({
                where: {
                    id: input.id
                }
            })
        )
    })
})
