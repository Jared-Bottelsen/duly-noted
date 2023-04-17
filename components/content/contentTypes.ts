export interface IContent {
  id: number,
  name: string,
  isFolder: boolean,
  children?: IContent[]
}
