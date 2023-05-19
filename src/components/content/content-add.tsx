import { FaFileAlt, FaFolderOpen } from "react-icons/fa";
import { IContent } from "~/utils/contentTypes";
import { testFolderAddition, testPageAddition } from "./test-content";
import { useState } from "react";

export default function ContentAdd(props) {
  const [isFolder, setIsFolder] = useState<boolean>(false);
  const [isPage, setIsPage] = useState<boolean>(false);
  const [contentName, setContentName] = useState<string>('');

  async function addContent(content: IContent, contentName: string) {
    !contentName ? content.name = 'Untitled' : content.name = contentName;

    props.addNewContent([
        ...props.contentArray,
        content
    ])
    
    try {
      const body = content
      await fetch('/api/post', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      })
    } catch (error) {
      console.error(error);
    }

    setIsFolder(false);
    setIsPage(false);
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
              onClick={() => addContent(isFolder ? testFolderAddition : testPageAddition, contentName)}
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
