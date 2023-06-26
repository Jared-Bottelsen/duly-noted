import { Button, Menu, MenuItem, MenuList } from "@mui/material";
import { BsPencilSquare } from "react-icons/bs";
import ContentAdd, { ContentAddProps } from "../content-add";
import { FaPlus, FaTrash } from "react-icons/fa";
import { useState } from "react";

interface FolderActionsProps {
    folderActionsAnchor: null | HTMLElement,
    setFolderActionsAnchor: Function,
    contentAddProps: ContentAddProps,
    parentAnchorEl: null | HTMLElement
    deleteFunction: Function,
    hideTripleDot: Function,
    toggleFolderEdit: Function,
    folderId: number
}

export default function FolderActions({
    folderActionsAnchor,
    setFolderActionsAnchor,
    parentAnchorEl,
    deleteFunction,
    hideTripleDot,
    contentAddProps,
    toggleFolderEdit,
    folderId
} : FolderActionsProps) {
    const [contentAddAnchor, setContentAddAnchor] = useState<null | HTMLElement>(null);
    const open = Boolean(folderActionsAnchor)

    const handleContentAddClick = () => {
        setContentAddAnchor(parentAnchorEl);
        setFolderActionsAnchor(null);
    }

    const handleClose = () => {
        setFolderActionsAnchor(null);
        hideTripleDot(false);
    }

    const handleDeleteClick = () => {
        handleClose();
        deleteFunction(true);
    }

    const handleEditClick = () => {
        hideTripleDot(false);
        setFolderActionsAnchor(null);
        toggleFolderEdit(folderId)
    }

    return (
        <>
            <Menu
                id="folder-actions-menu"
                anchorEl={folderActionsAnchor}
                open={open}
                onClose={handleClose}
                PaperProps={{
                    elevation: 0,
                    sx: {
                        overflow: 'visible',
                        filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.32))',
                        width: '250px',
                        backgroundColor: 'gray',
                        color: 'rgb(230 244 241)',
                    },
                }}
            >
                <MenuList>
                    <MenuItem sx={{display: 'flex', alignItems: 'center'}}>
                        <Button
                            onClick={handleContentAddClick}
                            fullWidth={true}
                            variant="contained"
                            color="info"
                            sx={{display: 'flex', gap: '0.6rem'}}
                        >
                            <FaPlus className="font-xl"/> Add Content
                        </Button>
                    </MenuItem>
                    <MenuItem sx={{display: 'flex', alignItems: 'center'}}>
                        <Button
                            onClick={handleEditClick}
                            fullWidth={true}
                            variant="contained"
                            color="warning"
                            sx={{display: 'flex', gap: '0.6rem'}}
                        >
                            <BsPencilSquare className="font-xl"/> Edit Folder
                        </Button>
                    </MenuItem>
                    <MenuItem sx={{display: 'flex', alignItems: 'center',}}>
                        <Button
                            onClick={handleDeleteClick}
                            fullWidth={true}
                            variant="contained"
                            color="error"
                            sx={{display: 'flex', gap: '0.6rem'}}
                        >
                            <FaTrash/> Delete Folder
                        </Button>
                    </MenuItem>
                </MenuList>
            </Menu>

            <ContentAdd
                refetchContent={contentAddProps.refetchContent}
                contentId={contentAddProps.contentId}
                setShowChildren={contentAddProps.setShowChildren}
                showChildren={contentAddProps.showChildren}
                hideTripleDot={hideTripleDot}
                setContentAddAnchor={setContentAddAnchor}
                contentAddAnchor={contentAddAnchor}
            />
        </>
    )
}