import { z } from "zod";

export interface IContent {
  name: string,
  isFolder: boolean,
  children?: IContent[]
}

export const Page = z.object({
  name: z.string(),
  isFolder: z.boolean(),
  folderId: z.string(),
  parentId: z.string()
})

export const Folder = z.object({
  name: z.string(),
  isFolder: z.boolean(),
  children: z.array(Page),
  parentId: z.string()
})

