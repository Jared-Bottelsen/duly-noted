import { AiFillCaretRight } from 'react-icons/ai';

export default function PageLink(props: any) {
  return (
    <>
      <div
        className='
          flex
          items-center
          w-full
          gap-1
          text-light-teal
          text-lg'
        role="button"
      >
        <button onClick={props.buttonClicked} className='hover:bg-dark-accent p-0.5 rounded-sm'>
          <AiFillCaretRight 
            className={`
              transition
              ease-in-out
              duration-300
              ${props.caretToggled ? 'rotate-90' : 'rotate-0'}`}
          />
        </button>
        <p>The Page Title</p>  
      </div>
    </>
  )
}