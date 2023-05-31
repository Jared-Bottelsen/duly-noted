import { Avatar, Button, Menu, MenuItem } from "@mui/material"
import { signOut } from "next-auth/react";
import { useUserContext } from "~/hooks/userContext";


export default function HeaderDropdown({ menuAnchor, setMenuAnchor}) {
    const isOpen = Boolean(menuAnchor);
    const { currentUser } = useUserContext();

    const handleClose = () => {
        setMenuAnchor(null);
    }
    return (
        <Menu
            anchorEl={menuAnchor}
            id="header-menu"
            open={isOpen}
            onClose={handleClose}
            PaperProps={{
                elevation: 0,
                sx: {
                    overflow: 'visible',
                    filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.32))',
                    width: '280px',
                    backgroundColor: 'gray',
                    color: 'rgb(230 244 241)',
                  },
            }}
        >
            <MenuItem sx={{marginBottom: '0.5rem'}} className="flex gap-4">
                <Avatar src={currentUser?.image}/> {currentUser?.name}
            </MenuItem>
            <MenuItem sx={{marginBottom: '1rem', display: 'flex', justifyContent: 'center'}}>
                {currentUser?.email}
            </MenuItem>
            <MenuItem>
                <Button variant="contained" color="info" fullWidth={true} onClick={() => signOut()}>
                    Sign Out
                </Button>
            </MenuItem>
        </Menu>
    )
}