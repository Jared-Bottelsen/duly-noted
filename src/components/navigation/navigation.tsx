import ActionSnackbar from '../alerts/actionSnackbar';
import { CircularProgress } from '@mui/material';
import Content from '../content/content';
import ContentAdd from '../content/content-add';
import { ContentTypes, ContentActions, ContentAlertType } from '~/utils/content.enums';
import { FaPlus } from 'react-icons/fa';
import Header from "../header/header";
import HeaderDropdown from "../header/header-dropdown/header-dropdown";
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

    const [headerDropdownVisibility, setHeaderDropdownVisibility] = useState(false);
    const [contentDropdownVisibility, setContentDropdownVisiblity] = useState(false);
    const [contentArray, setContentArray] = useState<any[]>([]);
    const [alertOpen, setAlertOpen] = useState(false);
    const [alertContent, setAlertContent] = useState('');
    const [alertType, setAlertType] = useState<ContentAlertType>();

    const contentDropdownMenu: any = useRef(null);
    const headerDropdownMenu: any = useRef(null);
    
    useEffect(() => {
        if (!contentArray.length && (user?.folders.length || user?.pages.length)) {
          setContentArray([...user.folders, ...user.pages])
        }

        function closeDropdown(e: Event) {
            if (headerDropdownMenu.current && headerDropdownVisibility && !headerDropdownMenu.current.contains(e.target)) {
                setHeaderDropdownVisibility(false);
            }
        }

        function closeContentDropdown(e: Event) {
            if (contentDropdownMenu.current && contentDropdownMenu && !contentDropdownMenu.current.contains(e.target)) {
                setContentDropdownVisiblity(false);
            }
        }

        document.addEventListener('mousedown', closeDropdown);
        document.addEventListener('mousedown', closeContentDropdown);

        return () => {
            document.removeEventListener('mousedown', closeDropdown);
            document.removeEventListener('mousedown', closeContentDropdown);
        }
    }, [contentArray, headerDropdownVisibility, user])

    function userLogout() {
        setHeaderDropdownVisibility(false);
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
                    <header ref={headerDropdownMenu}>
                        <button 
                            onClick={() => setHeaderDropdownVisibility(!headerDropdownVisibility)}
                            className="
                                w-full
                                pl-4
                                hover:bg-main
                                hover:bg-opacity-40
                                p-2
                                h-20"
                            >
                            <Header user={currentUser} imgDimensions={{ height: '50', width: '50' }}/>
                        </button>
                        { 
                            headerDropdownVisibility && 
                                <HeaderDropdown user={currentUser} userLogout={userLogout} />
                        }
                    </header>

                    <nav>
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
                                    <button
                                        onClick={() => setContentDropdownVisiblity(!contentDropdownVisibility)}
                                        className='
                                            flex
                                            items-center
                                            mt-2
                                            pl-4
                                            gap-2
                                            w-full
                                            text-light-teal
                                            text-lg
                                            hover:bg-main 
                                            hover:bg-opacity-40'
                                        >
                                        <FaPlus />
                                        Add Content
                                    </button>
                                    <div className='pl-4 mt-2'>
                                        {
                                            contentDropdownVisibility && 
                                                <ContentAdd
                                                    user={currentUser}
                                                    refetchContent={refetchContent}
                                                    setMenuVisibility={setContentDropdownVisiblity}
                                                    contentId={null}
                                                />
                                        }
                                    </div>
                                </section>
                            </>
                        }
                    </nav>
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
