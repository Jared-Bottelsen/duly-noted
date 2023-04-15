import { FaFolderOpen } from "react-icons/fa";

export default function folder(props) {
  return (
    <button
      onClick={() => props.toggle(props.childName)} 
      className='
        flex
        gap-2
        w-full
        items-center
        text-light-teal
        text-lg'
    >
      <FaFolderOpen className=" text-main"/>
      <p>{props.childName}</p>
    </button>
  )
}