import ContentAdd from "./content-add";
import { ContentActions, ContentTypes } from "~/utils/content.enums";
import { useState } from "react";
import { FaFolderOpen } from "react-icons/fa";
import { trpc } from "~/utils/trpc";
import ConfirmDialog from "../alerts/confirm";

export default function Folder({
  folder,
  id,
  refetchContent,
  setShowChildren,
  showChildren,
  toggle,
  user
}) {
  const [isShowing, setIsShowing] = useState(false);
  const [isMenuShowing, setIsMenuShowing] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const deleteFolder = trpc.folder.deleteFolder.useMutation({
    onSuccess: () => {
      refetchContent({
        contentType: ContentTypes.FOLDER,
        action: ContentActions.DELETE,
        content: 'Folder Deleted Successfully!'
      })
    },

    onError: () => {
      refetchContent({
          ContentType: ContentTypes.FOLDER,
          action: ContentActions.DELETE,
          content: ''
      })
    }
  })

  function toggleMenu() {
    setIsMenuShowing(!isMenuShowing);
  }

  function folderDelete() {
    deleteFolder.mutate({
      id: folder.id
    })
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
        <div className="flex items-center justify-center h-8 ml-auto text-xl text-light-teal">
              <div>
                <div className={!isShowing ? "w-14 h-6" : ""}>
                  {
                    isShowing && 
                      <div className="flex">
                        <span
                          role="button"
                          className="h-6 w-6 flex items-center justify-center rounded hover:bg-main"
                          onClick={() => toggleMenu()}>
                            +
                        </span>
                        <span
                          role="button"
                          className="h-6 w-6 mr-2 flex items-center justify-center rounded hover:bg-main"
                          onClick={() => setIsDialogOpen(true)}>
                            -
                        </span>
                      </div>
                  }
                </div>
                  {
                    isMenuShowing &&
                      <ContentAdd
                        user={user}
                        refetchContent={refetchContent}
                        contentId={folder.id}
                        setMenuVisibility={setIsMenuShowing}
                        setShowChildren={setShowChildren}
                        showChildren={showChildren}
                      />
                  }
              </div>
        </div>
      </div>
      <ConfirmDialog
        isDialogOpen={isDialogOpen}
        setIsDialogOpen={setIsDialogOpen}
        closeAction={folderDelete}
        dialogTitle="Really Delete Folder?"
        dialogBody="Are you sure you wish to delete this folder? This operation cannot be undone."
      />
    </>
  )
}
