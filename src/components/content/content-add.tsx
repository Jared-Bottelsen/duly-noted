import { FaFileAlt, FaFolderOpen } from "react-icons/fa";
import { trpc } from "~/utils/trpc";
import { useState } from "react";
import { ContentActions, ContentTypes } from "~/utils/content.enums";

interface ContentAddProps {
  contentId: string,
  refetchContent: Function,
  setMenuVisibility: Function,
  setShowChildren?: Function,
  showChildren?: {number: boolean},
  user: any
}

export default function ContentAdd({
    contentId,
    refetchContent,
    setMenuVisibility,
    setShowChildren,
    showChildren,
    user
  }: ContentAddProps) {

  const [isFolder, setIsFolder] = useState<boolean>(false);
  const [isPage, setIsPage] = useState<boolean>(false);
  const [contentName, setContentName] = useState<string>('');

  const createFolder = trpc.folder.create.useMutation({
      onSuccess: () => {
        refetchContent({
          contentType: ContentTypes.FOLDER,
          action: ContentActions.CREATE,
          content: 'Folder Successfully Created!'
        }) 
      },
      
      onError: () => {
        refetchContent({
          contentType: ContentTypes.FOLDER,
          action: ContentActions.CREATE,
          content: ''
        })
      }
  });

  const createChildFolder = trpc.folder.createChildFolder.useMutation({
      onSuccess: () => {
        refetchContent({
          contentType: ContentTypes.FOLDER,
          action: ContentActions.CREATE,
          content: 'Child Folder Successfully Created!'
        })
      },
      
      onError: () => {
        refetchContent({
          contentType: ContentTypes.FOLDER,
          action: ContentActions.CREATE,
          content: ''
        })
      }
  })
  
  const createPage = trpc.page.create.useMutation({
      onSuccess: () => {
        refetchContent({
          contentType: ContentTypes.PAGE,
          action: ContentActions.CREATE,
          content: 'Page Successfully Created'
        })
      },
      
      onError: () => {
        refetchContent({
          contentType: ContentTypes.PAGE,
          action: ContentActions.CREATE,
          content: ''
        })
      }
  })

  const createChildPage = trpc.page.createChildPage.useMutation({
      onSuccess: () => {
        refetchContent({
          contentType: ContentTypes.PAGE,
          action: ContentActions.CREATE,
          content: 'Child Page Successfully Created'
        })
      },
      
      onError: () => {
        refetchContent({
          contentType: ContentTypes.PAGE,
          action: ContentActions.CREATE,
          content: ''
        })
      }
  })

  function addContent(contentName: string) {
    if (isFolder) {
      if (contentId) {
        createChildFolder.mutate({
          name: contentName,
          isFolder: true,
          id: contentId
        })
        
        if (setShowChildren) {
          setShowChildren({...showChildren, [contentId]: true})
        }
      } else {
        createFolder.mutate({
          name: contentName,
          isFolder: true,
          userId: user.id
        })
      }
    } else if (isPage) {
      if (contentId) {
        createChildPage.mutate({
          name: contentName,
          isFolder: false,
          folderId: contentId,
        })
        
        if (setShowChildren) {
          setShowChildren({...showChildren, [contentId]: true})
        }
      } else {
        createPage.mutate({
          name: contentName,
          isFolder: false,
          userId: user.id
        })
      }
    }
    setIsFolder(false);
    setIsPage(false);
    setMenuVisibility(false);
}

  return (
    <div className="absolute z-50 w-72 h-32 bg-dark-accent flex items-center justify-center rounded-lg p-4">
      {
        (!isFolder && !isPage) &&
        <div className="flex gap-2 flex-col w-full text-light-teal text-lg">
          <button
            onClick={() => setIsFolder(true)}
            className="p-1 flex justify-center items-center gap-2 hover:bg-main border-2 rounded-lg"
          >
            <FaFolderOpen/>
            Add a Folder
          </button>
          <button
            onClick={() => setIsPage(true)}
            className="p-1 flex justify-center items-center gap-2 hover:bg-main border-2 rounded-lg"
          >
            <FaFileAlt/>
            Add a Page
          </button>
        </div>
      }
      {
        (isFolder || isPage) && 
        <form onSubmit={() => event?.preventDefault()} className="flex flex-col">
          <label className="text-light-teal">{`${isFolder ? 'Folder' : 'Page'} Name`}</label>
          <div className="flex flex-col gap-3">
            <input
              className="border-none focus-visible:outline-none text-dark-shade"
              autoFocus
              type="text"
              value={contentName}
              onChange={(e) => setContentName(e.target.value)}
            />
            <button
              onClick={() => addContent(contentName)}
              className="w-full border-2 rounded-lg hover:bg-main border-light-teal p-1 text-light-teal"
              >
              Add
            </button>
          </div>
        </form>
      }
    </div>
  )
}
