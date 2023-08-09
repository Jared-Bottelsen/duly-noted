import { Button, Menu, MenuItem, MenuList } from "@mui/material";
import { BsPencilSquare } from "react-icons/bs";
import { FaTrash } from "react-icons/fa";

interface PageActionsProps {
    pageActionsAnchor: null | HTMLElement,
    setPageActionsAnchor: Function,
    deleteFunction: Function,
    togglePageEdit: Function,
    pageId: string,
    setIsTripleDotShowing: Function,
}

export default function PageActions({
    pageActionsAnchor,
    setPageActionsAnchor,
    deleteFunction,
    togglePageEdit,
    pageId,
    setIsTripleDotShowing,
} : PageActionsProps) {
    const open = Boolean(pageActionsAnchor);

    const handleDeleteClick = () => {
        setPageActionsAnchor(null);
        deleteFunction(true);
    }

    const handleEditClick = () => {
        setPageActionsAnchor(null);
        setIsTripleDotShowing(false);
        togglePageEdit(pageId)
    }

    const handleClose = () => {
        setPageActionsAnchor(null);
        setIsTripleDotShowing(false);
    }

    return (
        <>
            <Menu
                id="page-actions-menu"
                open={open}
                anchorEl={pageActionsAnchor}
                onClose={handleClose}
                PaperProps={{
                    elevation: 0,
                    sx: {
                        overflow: 'visible',
                        filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.32))',
                        width: '250px',
                        backgroundColor: 'gray',
                        color: 'rgb(230 244 241)',
                    }
                }}
            >
                <MenuList>
                    <MenuItem sx={{display: 'flex', alignItems: 'center'}}>
                        <Button
                            onClick={handleEditClick}
                            fullWidth={true}
                            variant="contained"
                            color="info"
                            sx={{display: 'flex', gap: '0.6rem'}}
                        >
                            <BsPencilSquare className="text-l" /> Edit Page
                        </Button>
                    </MenuItem>
                    <MenuItem sx={{display: 'flex', alignItems: 'center'}}>
                        <Button
                            onClick={handleDeleteClick}
                            fullWidth={true}
                            variant="contained"
                            color="error"
                            sx={{display: 'flex', gap: '0.6rem'}} 
                        >
                            <FaTrash className="text-l" /> Delete Page
                        </Button>
                    </MenuItem>
                </MenuList>
            </Menu>
        </>
    )
}