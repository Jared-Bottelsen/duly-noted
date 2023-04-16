export enum ContentType {
  PAGE = 'Page',
  FOLDER = 'Folder'
}

export interface IContent {
  id: number,
  name: string,
  contentType: ContentType,
  isFolder: boolean,
  children?: IContent[]
}
