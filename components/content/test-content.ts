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
                      id: 11222,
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
                                      id: 11222,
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
      isFolder: false,
  },
  {
      id: 43423,
      name: 'Folder 3',
      isFolder: true,
      children: [
          {
              id: 54542,
              isFolder: false,
          }
      ]
  }
]
