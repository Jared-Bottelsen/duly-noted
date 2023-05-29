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
import { signOut } from "next-auth/react";
import { trpc } from "~/utils/trpc";
import { useEffect, useState, MouseEvent } from "react";

interface AlertOptions {
    contentType: ContentTypes,
    action: ContentActions,
    content: string
}

export default function MobileNavigation({ currentUser }) {
    const {data: user, refetch} = trpc.user.getWithContent.useQuery(currentUser.id);
    const [isOpen, setIsOpen] = useState(false);
    const [contentArray, setContentArray] = useState<any[]>([]);
    const [alertOpen, setAlertOpen] = useState(false);
    const [alertContent, setAlertContent] = useState('');
    const [alertType, setAlertType] = useState<ContentAlertType>();
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

    const theme = useTheme();
    const tablet = useMediaQuery(theme.breakpoints.up('md'));  


    useEffect(() => {
        if (!contentArray.length && (user?.folders.length || user?.pages.length)) {
          setContentArray([...user.folders, ...user.pages])
        }

    }, [contentArray, user])


    const openDrawer = () => {
        setIsOpen(true);
    }

    const closeDrawer = () => {
        setIsOpen(false);
    }

    const handleAddContentClick = (event: MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    }

    function refetchContent(alertOptions?: AlertOptions) {
        refetch().then((updatedContent: any) => {
          const { data } = updatedContent;
          setContentArray([...data.folders, ...data.pages]);
          if (alertOptions) {
              setAlertOpen(true);
              setAlertType(ContentAlertType.SUCCESS);
              setAlertContent(alertOptions.content);
          }
          }).catch(() => {
              if (alertOptions) {
                  setAlertOpen(true);
                  setAlertType(ContentAlertType.ERROR);
                  setAlertContent(`Failed to ${alertOptions.action} ${alertOptions.contentType}, please try again`);
              }
          })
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
                        <Header signOut={signOut} user={user}/>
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
                     !user && 
                        <div className="w-full flex justify-center">
                            <CircularProgress/>
                        </div>
                }
                {
                    user && 
                        <>
                            <Content
                                user={currentUser}
                                content={contentArray}
                                refetchContent={refetchContent}
                            />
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
                                user={currentUser}
                                refetchContent={refetchContent}
                                contentId={''}
                                contentAddAnchor={anchorEl}
                                setContentAddAnchor={setAnchorEl}
                            />
                        </>
                }

            </Drawer>
            <ActionSnackbar
                alertOpen={alertOpen}
                setAlertOpen={setAlertOpen}
                content={alertContent}
                alertType={alertType}
            />
        </>
    )
}