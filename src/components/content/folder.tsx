import ContentAdd from "./content-add";
import { useState } from "react";
import { FaFolderOpen } from "react-icons/fa";

export default function Folder({folder, id, refetchContent, setMenuVisibility, toggle, user}) {
  const [isShowing, setIsShowing] = useState(false);
  const [isMenuShowing, setIsMenuShowing] = useState(false);

  function toggleMenu() {
    setIsMenuShowing(!isMenuShowing);
  }

  return (
    <>
      <div
        onMouseEnter={() => setIsShowing(true)}
        onMouseLeave={() => setIsShowing(false)} 
        className="flex"
      >
        <button
          onClick={() => toggle(id)} 
          className='
            flex
            gap-2
            w-full
            items-center
            text-light-teal
            text-xl'
        >
          <div className="w-full flex justify-start">
            <div className="flex items-center gap-2">
              <FaFolderOpen className=" text-main"/>
              <p>{folder.name}</p>
            </div>
          </div>
        </button>
        <div className="flex items-center justify-center w-12 h-8 ml-auto text-xl text-light-teal">
          {
            isShowing && 
              <span
                role="button"
                className="h-6 w-6 flex items-center justify-center rounded hover:bg-main"
                onClick={() => toggleMenu()}>
                  +
              </span>
          }
        </div>
      </div>

      {
        isMenuShowing &&
          <ContentAdd
            user={user}
            refetchContent={refetchContent}
            contentId={folder.id}
            setMenuVisibility={setMenuVisibility}
          />
      }
    </>
  )
}
