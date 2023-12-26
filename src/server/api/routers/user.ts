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
        /**
         * Pull current user and include 10 levels deep of folder children
         * This is a workaround until prisma implements recursive includes on queries
         */
        return (
            prisma.user.findFirst({
                where: {
                id: input  
                },
                include: {
                    pages: true,
                    folders: { 
                        include: { 
                            pages: true,
                            folders: {
                                include: {
                                    pages: true,
                                    folders: {
                                            include: {
                                                pages: true,
                                                folders: {
                                                    include: {
                                                        pages: true,
                                                        folders: {
                                                            include: {
                                                                pages: true,
                                                                folders: {
                                                                    include: {
                                                                        pages: true,
                                                                        folders: {
                                                                            include: {
                                                                                pages: true,
                                                                                folders: {
                                                                                    include: {
                                                                                        pages: true,
                                                                                        folders: {
                                                                                            include: {
                                                                                                pages: true,
                                                                                                folders: {
                                                                                                    include: {
                                                                                                        pages: true,
                                                                                                        folders: {
                                                                                                            include: {
                                                                                                                pages: true,
                                                                                                                folders: true
                                                                                                            }
                                                                                                        }
                                                                                                    }
                                                                                                }
                                                                                            }
                                                                                        }
                                                                                    }
                                                                                }
                                                                            }
                                                                        }
                                                                    }
                                                                }
                                                            }
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        },
                    }
                })
            )
        }
    )
})
