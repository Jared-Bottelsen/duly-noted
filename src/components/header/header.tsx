import { Avatar, Button, Skeleton, useMediaQuery, useTheme } from "@mui/material"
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
            {
                
                currentUser && 
                    <>
                        <Button
                            onClick={handleClick}
                            size="medium"
                            fullWidth={true}
                            disableRipple={true}
                            sx={{
                                color: 'rgb(230 244 241)',
                                fontSize: '18px',
                                textTransform: 'capitalize',
                                display: 'flex',
                                gap: '1rem',
                                justifyContent: 'start',
                                margin: '0.4rem 0 0.4rem 0.4rem',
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
            }

            {
                !currentUser &&
                    <div className="flex gap-4 items-center ml-3 h-16">
                        <Skeleton
                            variant="circular"
                            height={50}
                            width={50}
                            style={{backgroundColor: 'rgba(255,255,255,0.1)'}}
                        ></Skeleton>
                        <Skeleton
                            height={50}
                            width={200}
                            style={{backgroundColor: 'rgba(255,255,255,0.1)'}}
                        ></Skeleton>
                    </div>
            }
        </>
    )
}
