import { BsThreeDots } from 'react-icons/bs';
import ContentAdd from "../content-add";
import { ContentActions, ContentTypes } from "~/utils/content.enums";
import { MouseEvent, useState } from "react";
import { FaFolderOpen } from "react-icons/fa";
import { trpc } from "~/utils/trpc";
import ConfirmDialog from "../../alerts/confirm";
import { IconButton } from "@mui/material";
import FolderActions from './folder-actions';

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
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [actionsAnchorEl, setActionsAnchorEl] = useState<null | HTMLElement>(null);
  const [tripleDotEl, setTripleDotEl] = useState<null | HTMLElement>(null);

  const handleShowActionsMenu = (event: MouseEvent<HTMLElement>) => {
    setActionsAnchorEl(event.currentTarget);
    setTripleDotEl(event.currentTarget);
  }
 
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
        <div className="h-8 ml-auto text-xl text-light-teal">
            {
              isShowing && 
                <IconButton onClick={handleShowActionsMenu}>
                  <BsThreeDots className='text-light-teal'/>
                </IconButton>
            }
            <FolderActions
              folderActionsAnchor={actionsAnchorEl}
              setFolderActionsAnchor={setActionsAnchorEl}
              parentAnchorEl={tripleDotEl}
              deleteFunction={setIsDialogOpen}
              hideTripleDot={setIsShowing}
              contentAddProps={{
                user: user,
                refetchContent: refetchContent,
                contentId: folder.id,
                setShowChildren: setShowChildren,
                showChildren: showChildren,
                contentAddAnchor: anchorEl,
                setContentAddAnchor: setAnchorEl
              }}
            />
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
