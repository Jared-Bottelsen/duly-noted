import ActionSnackbar from '../alerts/actionSnackbar';
import { Button, CircularProgress } from '@mui/material';
import Content from '../content/content';
import ContentAdd from '../content/content-add';
import { ContentTypes, ContentActions, ContentAlertType } from '~/utils/content.enums';
import { FaPlus } from 'react-icons/fa';
import Header from "../header/header";
import { MouseEvent, useState} from 'react'
import { Resizable } from 're-resizable';
import { useUserContext } from '~/hooks/userContext';

interface AlertOptions {
    contentType: ContentTypes,
    action: ContentActions,
    content: string
}

export default function Navigation() {
    const {
        currentUser,
        currentUserContent,
        refetch,
        setCurrentUserContent
    } = useUserContext();

    const [alertOpen, setAlertOpen] = useState(false);
    const [alertContent, setAlertContent] = useState('');
    const [alertType, setAlertType] = useState<ContentAlertType>();
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

    const handleAddContentClick = (event: MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    }

    function refetchContent(alertOptions?: AlertOptions) {
        refetch().then((updatedContent: any) => {
            const { data } = updatedContent;
                setCurrentUserContent([...data.folders, ...data.pages]);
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
            <Resizable
                minWidth={300}
                maxWidth={500}
            >
                <aside className="h-screen bg-dark-shade">

                    <Header />

                    <section className='mt-4'>
                        {
                            !currentUser && 
                                <div className='w-full flex justify-center'>
                                    <CircularProgress />
                                </div>
                        }
                        {
                            currentUser && 
                                <>
                                    <Content
                                        content={currentUserContent}
                                        refetchContent={refetchContent}
                                    />
                                    <section>
                                        <div className='flex justify-center mt-6'>
                                            <Button
                                                onClick={handleAddContentClick}
                                                sx={{width: '250px'}}
                                                startIcon={<FaPlus />}
                                                variant='contained'
                                                color='info'
                                            >
                                                Add Content
                                            </Button>
                                        </div>
                                        <ContentAdd
                                            refetchContent={refetchContent}
                                            contentId={''}
                                            contentAddAnchor={anchorEl}
                                            setContentAddAnchor={setAnchorEl}
                                        />
                                    </section>
                                </>
                        }
                    </section>
                </aside>
            </Resizable>

            <ActionSnackbar
                alertOpen={alertOpen}
                setAlertOpen={setAlertOpen}
                content={alertContent}
                alertType={alertType}
            />
        </>
    )
}
