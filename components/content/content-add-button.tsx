import { FaFileAlt, FaFolderOpen } from "react-icons/fa";

export default function ContentAddButton() {
  return (
    <div className="absolute w-72 h-32 bg-dark-accent flex items-center justify-center rounded-lg p-4">
      <div className="flex gap-2 flex-col w-full text-light-teal text-lg">
        <div className="flex items-center gap-1 justify-center w-full hover:bg-main border-2 rounded-lg">
          <FaFolderOpen/>
          <button className="text-light-teal text-lg p-1">Add a Folder</button>
        </div>
        <div className="flex items-center gap-1 justify-center w-full hover:bg-main border-2 rounded-lg">
          <FaFileAlt/>
          <button className="text-light-teal text-lg p-1">Add a Page</button>
        </div>
      </div>
    </div>
  )
}