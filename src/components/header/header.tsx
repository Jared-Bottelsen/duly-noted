import { Avatar, Button, useMediaQuery, useTheme } from "@mui/material"
import HeaderDropdown from "./header-dropdown/header-dropdown";
import { MouseEvent, useState } from "react"
import { useUserContext } from "~/hooks/userContext";

export default function Header() {
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const { currentUser } = useUserContext();
    const handleClick = (event: MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    }

    const theme = useTheme();
    const tablet = useMediaQuery(theme.breakpoints.up('md'));
  
    return (
        <>
            <Button
                onClick={handleClick}
                size="medium"
                fullWidth={true}
                sx={{
                    color: 'rgb(230 244 241)',
                    fontSize: '18px',
                    textTransform: 'capitalize',
                    display: 'flex',
                    gap: '1rem',
                    justifyContent: 'start',
                    marginLeft: '0.4rem'
                }}
            >
                <Avatar
                    src={currentUser?.image}
                    imgProps={{referrerPolicy: "no-referrer"}}
                    sx={{width: '50px', height: '50px'}}
                />
                {tablet && currentUser?.name}
            </Button>
            <HeaderDropdown
                menuAnchor={anchorEl}
                setMenuAnchor={setAnchorEl}
            ></HeaderDropdown>
        </>
    )
}
