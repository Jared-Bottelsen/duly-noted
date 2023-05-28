import ActionSnackbar from '../alerts/actionSnackbar';
import { Button, CircularProgress } from '@mui/material';
import Content from '../content/content';
import ContentAdd from '../content/content-add';
import { ContentTypes, ContentActions, ContentAlertType } from '~/utils/content.enums';
import { FaPlus } from 'react-icons/fa';
import Header from "../header/header";
import { MouseEvent, useEffect, useState} from 'react'
import { Resizable } from 're-resizable';
import { signOut } from 'next-auth/react';
import { trpc } from '~/utils/trpc';

interface AlertOptions {
    contentType: ContentTypes,
    action: ContentActions,
    content: string
}

export default function Navigation({ currentUser }) {
    const {data: user, refetch} = trpc.user.getWithContent.useQuery(currentUser.id);

    const [contentArray, setContentArray] = useState<any[]>([]);
    const [alertOpen, setAlertOpen] = useState(false);
    const [alertContent, setAlertContent] = useState('');
    const [alertType, setAlertType] = useState<ContentAlertType>();
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

    const handleAddContentClick = (event: MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    }
    
    useEffect(() => {
        if (!contentArray.length && (user?.folders.length || user?.pages.length)) {
          setContentArray([...user.folders, ...user.pages])
        }

    }, [contentArray, user])

    function userLogout() {
        signOut();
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
            <Resizable
                minWidth={300}
                maxWidth={500}
            >
                <aside className="h-screen bg-dark-shade">

                    <Header user={currentUser} signOut={userLogout}/>

                    <section className='mt-4'>
                        {
                            !user && 
                                <div className='w-full flex justify-center'>
                                    <CircularProgress />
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
                                            user={currentUser}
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
