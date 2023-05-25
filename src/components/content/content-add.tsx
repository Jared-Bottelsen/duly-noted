import { FaFileAlt, FaFolderOpen } from "react-icons/fa";
import { useState } from "react";
import { trpc } from "~/utils/trpc";

export default function ContentAdd(props: any) {
  const [isFolder, setIsFolder] = useState<boolean>(false);
  const [isPage, setIsPage] = useState<boolean>(false);
  const [contentName, setContentName] = useState<string>('');
  const createFolder = trpc.folder.create.useMutation({
    onSuccess: () =>  props.refetchContent() 
  });
  const createPage = trpc.page.create.useMutation({
    onSuccess: () => props.refetchContent()
  })

  const createChildPage = trpc.page.createChildPage.useMutation({
    onSuccess: () => props.refetchContent()
  })

  const createChildFolder = trpc.folder.createChildFolder.useMutation({
    onSuccess: () => props.refetchContent()
  })

  function addContent(contentName: string) {
    if (isFolder) {
      if (props.contentId) {
        createChildFolder.mutate({
          name: contentName,
          isFolder: true,
          id: props.contentId
        })
      } else {
        createFolder.mutate({
          name: contentName,
          isFolder: true,
          userId: props.user.id
        })
      }
    } else if (isPage) {
      if (props.contentId) {
        createChildPage.mutate({
          name: contentName,
          isFolder: false,
          folderId: props.contentId,
        })
      } else {
        createPage.mutate({
          name: contentName,
          isFolder: false,
          userId: props.user.id
        })
      }
    }
    setIsFolder(false);
    setIsPage(false);
    props.setMenuVisibility(false);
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
              className="border-none focus-visible:outline-none"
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
