import { z } from "zod";

export interface IContent {
  name: string,
  isFolder: boolean,
  children?: IContent[]
}

export const IPage = z.object({
  name: z.string(),
  isFolder: z.boolean(),
  folderId: z.string(),
  parentId: z.string()
})

export const IFolder = z.object({
  name: z.string(),
  isFolder: z.boolean(),
  userId: z.string(),
  pages: z.array(IPage).optional()
})

