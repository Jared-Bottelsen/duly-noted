import ActionSnackbar from "../alerts/actionSnackbar";
import { 
    AppBar,
    Button,
    CircularProgress,
    Drawer,
    IconButton,
    Toolbar,
    useMediaQuery,
    useTheme 
} from "@mui/material";
import { ContentActions, ContentAlertType, ContentTypes } from "~/utils/content.enums";
import ContentAdd from "../content/content-add";
import Content from "../content/content";
import { FaPlus } from "react-icons/fa";
import { GiHamburgerMenu } from 'react-icons/gi';
import Header from "../header/header";
import { MdOutlineArrowBackIos } from 'react-icons/md';
import { useAtom } from 'jotai';
import { useState, MouseEvent } from "react";
import { useUserContext } from "~/hooks/userContext";
import { snackbarOptions } from "~/hooks/snackbarState";

interface AlertOptions {
    contentType: ContentTypes,
    action: ContentActions,
    content: string
}

export default function MobileNavigation() {
    const [isOpen, setIsOpen] = useState(false);
    const [alertOpen, setAlertOpen] = useState(false);
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

    const { currentUser, currentUserContent } = useUserContext();

    const [alertOptions, setAlertOptions] = useAtom(snackbarOptions);

    const theme = useTheme();
    const tablet = useMediaQuery(theme.breakpoints.up('md'));  


    const openDrawer = () => {
        setIsOpen(true);
    }

    const closeDrawer = () => {
        setIsOpen(false);
    }

    const handleAddContentClick = (event: MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    }

    return (
        <>
            <AppBar position="sticky">
                <Toolbar sx={{backgroundColor: 'rgb(42 41 48)', height: '75px'}}>
                    <IconButton
                        size="large"
                        sx={{color: "rgb(230 244 241)"}}
                        onClick={openDrawer}
                    >
                        <GiHamburgerMenu />
                    </IconButton>
                    <div className="ml-auto">
                        <Header />
                    </div>
                </Toolbar>
            </AppBar>
            <Drawer 
                anchor="left"
                open={isOpen}
                onClose={closeDrawer}
                ModalProps={{
                    keepMounted: true
                }}      
                PaperProps={{
                    sx: {
                        backgroundColor: 'rgb(42 41 48)',
                        maxWidth: '100%',
                        minWidth: `${tablet ? '50%' : '75%'}`,
                        padding: '1rem 0.5rem 0 0'
                    }
                }}
            >
                <div className="flex justify-between items-center mb-6 px-2">
                    <h1 className="text-light-teal text-2xl ml-2">Content</h1>
                    <IconButton
                        sx={{
                            color: 'rgb(230 244 241)',
                            padding: '0'
                        }}
                        onClick={() => setIsOpen(false)}
                    >
                        <MdOutlineArrowBackIos/>
                    </IconButton>
                </div>
                {
                     !currentUser && 
                        <div className="w-full flex justify-center">
                            <CircularProgress/>
                        </div>
                }
                {
                    currentUser && 
                        <>
                            <div className="navigation-container">
                                <Content content={currentUserContent} />
                            </div>
                            <div className="flex justify-center mt-6">
                                <Button
                                    onClick={handleAddContentClick}
                                    sx={{width: '250px'}}
                                    startIcon={<FaPlus />}
                                    variant='contained'
                                    color='info'
                                >
                                    Add
                                </Button>
                            </div>
                            <ContentAdd
                                contentId={''}
                                contentAddAnchor={anchorEl}
                                setContentAddAnchor={setAnchorEl}
                            />
                        </>
                }

            </Drawer>
            <ActionSnackbar
                alertOpen={alertOptions.isOpen}
                setAlertOpen={setAlertOptions}
                content={alertOptions.content}
                alertType={alertOptions.type}
            />
        </>
    )
}