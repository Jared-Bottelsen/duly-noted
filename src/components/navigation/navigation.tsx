import ActionSnackbar from '../alerts/actionSnackbar';
import { Button, CircularProgress, Skeleton } from '@mui/material';
import Content from '../content/content';
import ContentAdd from '../content/content-add';
import { ContentTypes, ContentActions, ContentAlertType } from '~/utils/content.enums';
import { FaPlus } from 'react-icons/fa';
import Header from "../header/header";
import { MouseEvent, useState} from 'react'
import { Resizable } from 're-resizable';
import { useAtom } from 'jotai';
import { useUserContext } from '~/hooks/userContext';
import { snackbarOptions } from '~/hooks/snackbarState';

export default function Navigation() {
    const { currentUser, currentUserContent } = useUserContext();

    const [alertOptions, setAlertOptions]  = useAtom(snackbarOptions);

    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

    const handleAddContentClick = (event: MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    }

    return (
        <>
            <Resizable
                minWidth={300}
                maxWidth={500}
            >
                <aside className="h-screen bg-dark-shade flex flex-col">
                    <Header />
                    {
                        !currentUser && 
                            <div className='w-full h-full flex flex-col items-center mt-24'>
                                <CircularProgress sx={{color: 'rgba(255, 255, 255, 0.2)'}}/>
                                <div className='mt-auto mb-4'>
                                    <Skeleton
                                        height={60}
                                        width={250}
                                        style={{backgroundColor: 'rgba(255, 255, 255, 0.1)'}}
                                    ></Skeleton>
                                </div>
                            </div>
                    }
                    {
                        currentUser && 
                            <>
                                <section className='mt-4 navigation-container'>
                                    <div className='overflow-auto'>
                                        <Content content={currentUserContent} />
                                    </div>
                                </section>

                                <div className='flex justify-center mt-auto mb-5'>
                                    <Button
                                        onClick={handleAddContentClick}
                                        sx={{width: '250px', height: '40px'}}
                                        startIcon={<FaPlus />}
                                        variant='contained'
                                        color='info'
                                    >
                                        Add Content
                                    </Button>
                                </div>
                                <ContentAdd
                                    contentId={''}
                                    contentAddAnchor={anchorEl}
                                    setContentAddAnchor={setAnchorEl}
                                />
                            </>
                    }
                </aside>
            </Resizable>

            <ActionSnackbar
                alertOpen={alertOptions.isOpen}
                setAlertOpen={setAlertOptions}
                content={alertOptions.content}
                alertType={alertOptions.type}
            />
        </>
    )
}
