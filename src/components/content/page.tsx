import { FaFileAlt } from "react-icons/fa"
import Link from "next/link";

export default function PageLink({link, name}) {
  return (
    <>
      <Link href={link}>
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
            <p>{name}</p>  
        </div>
      </Link>
    </>
  )
}