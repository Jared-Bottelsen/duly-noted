import { FaFileAlt } from "react-icons/fa"
import Link from "next/link";

export default function PageLink(props) {
  return (
    <>
      <Link href={props.link}>
        <div
          className='
            flex
            items-center
            w-full
            gap-2
            text-light-teal
            text-lg'
        >
            <FaFileAlt />
            <p>The Page Title</p>  
        </div>
      </Link>
    </>
  )
}