import ActionSnackbar from '../alerts/actionSnackbar';
import { Button, CircularProgress } from '@mui/material';
import Content from '../content/content';
import ContentAdd from '../content/content-add';
import { ContentTypes, ContentActions, ContentAlertType } from '~/utils/content.enums';
import { FaPlus } from 'react-icons/fa';
import Header from "../header/header";
import { Resizable } from 're-resizable';
import { signOut } from 'next-auth/react';
import { useEffect, useRef, useState} from 'react'
import { trpc } from '~/utils/trpc';

interface AlertOptions {
    contentType: ContentTypes,
    action: ContentActions,
    content: string
}

export default function Navigation({ currentUser }) {
    const {data: user, refetch} = trpc.user.getWithContent.useQuery(currentUser.id);

    const [contentDropdownVisibility, setContentDropdownVisiblity] = useState(false);
    const [contentArray, setContentArray] = useState<any[]>([]);
    const [alertOpen, setAlertOpen] = useState(false);
    const [alertContent, setAlertContent] = useState('');
    const [alertType, setAlertType] = useState<ContentAlertType>();

    const contentDropdownMenu: any = useRef(null);
    
    useEffect(() => {
        if (!contentArray.length && (user?.folders.length || user?.pages.length)) {
          setContentArray([...user.folders, ...user.pages])
        }

        function closeContentDropdown(e: Event) {
            if (contentDropdownMenu.current && contentDropdownMenu && !contentDropdownMenu.current.contains(e.target)) {
                setContentDropdownVisiblity(false);
            }
        }

        document.addEventListener('mousedown', closeContentDropdown);

        return () => {
            document.removeEventListener('mousedown', closeContentDropdown);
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

                    <section>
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
                                    <section ref={contentDropdownMenu} >
                                        <div className='flex justify-center mt-6'>
                                            <Button
                                                onClick={() => setContentDropdownVisiblity(!contentDropdownVisibility)}
                                                sx={{width: '250px'}} startIcon={<FaPlus />}
                                                variant='outlined'
                                            >
                                                Add Content
                                            </Button>
                                        </div>
                                        <div className='pl-4 mt-2'>
                                            {
                                                contentDropdownVisibility && 
                                                    <ContentAdd
                                                        user={currentUser}
                                                        refetchContent={refetchContent}
                                                        setMenuVisibility={setContentDropdownVisiblity}
                                                        contentId={''}
                                                    />
                                            }
                                        </div>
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
