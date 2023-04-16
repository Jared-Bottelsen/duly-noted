import { IContent, ContentType } from "./contentTypes";

export const testContent: any[] = [
  {
      id: 12345,
      name: 'Folder 1',
      isFolder: true,
      children: [
          {
              id: 11223,
              name: 'Folder 2',
              isFolder: true,
              children: [
                  {
                      id: 12455,
                      name: 'Page 1',
                      isFolder: false,
                  },
                  {
                      id: 12345,
                      name: 'Folder 3',
                      isFolder: true,
                      children: [
                          {
                              id: 11223,
                              name: 'Folder 4',
                              isFolder: true,
                              children: [
                                  {
                                      id: 44433,
                                      name: 'Page 2',
                                      isFolder: false,
                                  }
                              ]
                          }
                      ]
                  },
              ]
          }
      ]
  },
  {
      id: 44332,
      name: 'Page 3',
      isFolder: false,
  },
  {
      id: 43423,
      name: 'Folder 3',
      isFolder: true,
      children: [
          {
              id: 54542,
              name: 'Page 4',
              isFolder: false,
          }
      ]
  }
]

export const testFolderAddition: IContent = {
    id: (Math.random() * 100),
    name: `Untitled`,
    contentType: ContentType.FOLDER,
    isFolder: true,
    children: [
      {
        id: (Math.random() * 100),
        name: `Untitled`,
        contentType: ContentType.PAGE,
        isFolder: false,
      }
    ]
  };

export const testPageAddition: IContent = {
    id: (Math.random() * 100),
    name: `Untitled`,
    contentType: ContentType.PAGE,
    isFolder: false,
  }
