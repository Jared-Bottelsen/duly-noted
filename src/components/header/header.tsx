import { Avatar, Button } from "@mui/material"
import { MouseEvent, useState } from "react"
import HeaderDropdown from "./header-dropdown/header-dropdown";

export default function Header({user, signOut}) {
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const handleClick = (event: MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    }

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
                <Avatar sx={{width: '50px', height: '50px'}} src={user?.image}/>
                {user?.name}
            </Button>
            <HeaderDropdown
                menuAnchor={anchorEl}
                setMenuAnchor={setAnchorEl}
                user={user}
                signOut={signOut}
            ></HeaderDropdown>
        </>
    )
}
