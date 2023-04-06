import { AiFillCaretRight } from 'react-icons/ai';

export default function PageNav() { 
  return (
    <>
      <button
        className='
          flex
          pl-6
          w-full
          items-center
          gap-2
          text-light-teal
          text-lg
          hover:bg-main 
          hover:bg-opacity-40'
      >
        <AiFillCaretRight/>
        <p>The Page Title</p>  
      </button>
    </>
  )
}