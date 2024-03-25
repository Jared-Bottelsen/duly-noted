import { BsThreeDots } from 'react-icons/bs';
import ConfirmDialog from "../../alerts/confirm";
import { ContentActions, ContentTypes } from "~/utils/content.enums";
import { FaFolderOpen } from "react-icons/fa";
import FolderActions from './folder-actions';
import { IconButton, useMediaQuery, useTheme } from "@mui/material";
import { createRef, useState } from "react";
import { trpc } from "~/utils/trpc";
import { useUserContext } from '~/hooks/userContext';

export default function Folder({
    folder,
    id,
    setShowChildren,
    showChildren,
    toggle,
    toggleFolderEdit
}) {

    const [isTripleDotShowing, setIsTripleDotShowing] = useState<boolean>(false);
    const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false);
    const [actionsAnchorEl, setActionsAnchorEl] = useState<null | HTMLElement>(null);
    const [tripleDotEl, setTripleDotEl] = useState<null | HTMLElement>(null);

    const tripleDotAnchor = createRef<HTMLDivElement>();

    const { refetchContent } = useUserContext();

    const theme = useTheme();
    const desktop = useMediaQuery(theme.breakpoints.up('lg'));

    const handleShowActionsMenu = () => {
        setActionsAnchorEl(tripleDotAnchor.current as HTMLDivElement);
        setTripleDotEl(tripleDotAnchor.current as HTMLDivElement);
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
                onMouseEnter={() => setIsTripleDotShowing(true)}
                onMouseLeave={() => setIsTripleDotShowing(false)} 
                className="flex h-8"
            >
                <button
                    onClick={() => toggle(id)} 
                    data-testid="toggle-button"
                    className='
                        flex
                        gap-2
                        w-full
                        items-center
                        text-light-teal
                        text-xl'
                >
                <div className="flex justify-start">
                    <div className="flex items-center gap-2">
                        <FaFolderOpen className=" text-main"/>
                        <p data-testid="folder-name">{folder.name}</p> 
                    </div>
                </div>
                </button>
                <div ref={tripleDotAnchor} className="ml-auto flex text-xl w-10 text-light-teal">
                    {
                        (isTripleDotShowing || !desktop) && 
                            <IconButton
                                sx={{ padding: '5px' }} 
                                onClick={handleShowActionsMenu}
                                data-testid="triple-dot-button"
                            >
                                <BsThreeDots className='text-light-teal self-center'/>
                            </IconButton>
                    }
                    <FolderActions
                        folderActionsAnchor={actionsAnchorEl}
                        setFolderActionsAnchor={setActionsAnchorEl}
                        parentAnchorEl={tripleDotEl}
                        deleteFunction={setIsDialogOpen}
                        hideTripleDot={setIsTripleDotShowing}
                        toggleFolderEdit={toggleFolderEdit}
                        folderId={folder.id}
                        contentAddProps={{
                            contentId: folder.id,
                            setShowChildren: setShowChildren,
                            showChildren: showChildren,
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
