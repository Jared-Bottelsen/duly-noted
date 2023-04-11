import { FaFileAlt } from "react-icons/fa"  

export default function PageLink() {
  return (
    <>
      <div
        className='
          flex
          items-center
          w-full
          gap-2
          text-light-teal
          text-lg'
        role="button"
      >
        <FaFileAlt />
        <p>The Page Title</p>  
      </div>
    </>
  )
}