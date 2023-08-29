import { z } from "zod";

export const IPage = z.object({
    name: z.string(),
    isFolder: z.boolean(),
    userId: z.string(),
    folderId: z.string(),
    content: z.string().optional(),
})

export const IFolder = z.object({
    id: z.string().optional(),
    name: z.string(),
    isFolder: z.boolean(),
    userId: z.string().optional(),
    pages: z.array(IPage).optional()
})

export const IContentNameUpdateBody = z.object({
    id: z.string(),
    name: z.string()
})

export const IContent = z.array(
    z.array(IFolder),
    z.array(IPage)
)
