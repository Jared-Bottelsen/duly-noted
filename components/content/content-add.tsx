import { FaFileAlt, FaFolderOpen } from "react-icons/fa";
import { IContent } from "./contentTypes";
import { testFolderAddition, testPageAddition } from "./test-content";
import { useState } from "react";

export default function ContentAdd(props) {
  const [isFolder, setIsFolder] = useState<boolean>(false);
  const [isPage, setIsPage] = useState<boolean>(false);
  const [contentName, setContentName] = useState<string>('');

  function addContent(content: IContent, contentName: string) {
    content.name = contentName;
    props.addNewContent([
        ...props.contentArray,
        content
    ])
    setIsFolder(false);
    setIsPage(false);
}

  return (
    <div className="absolute w-72 h-32 bg-dark-accent flex items-center justify-center rounded-lg p-4">
      {
        (!isFolder && !isPage) &&
        <div className="flex gap-2 flex-col w-full text-light-teal text-lg">
          <div className="flex items-center gap-1 justify-center w-full hover:bg-main border-2 rounded-lg">
            <FaFolderOpen/>
            <button onClick={() => setIsFolder(true)} className="text-light-teal text-lg p-1">Add a Folder</button>
          </div>
          <div className="flex items-center gap-1 justify-center w-full hover:bg-main border-2 rounded-lg">
            <FaFileAlt/>
            <button onClick={() => setIsPage(true)} className="text-light-teal text-lg p-1">Add a Page</button>
          </div>
        </div>
      }
      {
        (isFolder || isPage) && 
        <div className="text-black">
          <form onSubmit={() => event?.preventDefault()}>
            <label>{`Enter ${isFolder ? 'Folder' : 'Page'} Name`}</label>
            <input type="text" value={contentName} onChange={(e) => setContentName(e.target.value)} />
            <button onClick={() => addContent(isFolder ? testFolderAddition : testPageAddition, contentName)}>Add</button>
          </form>
        </div>
      }
    </div>
  )
}