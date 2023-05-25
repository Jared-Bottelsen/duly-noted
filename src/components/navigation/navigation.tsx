import { signOut } from 'next-auth/react';
import { useState, useRef, useEffect } from 'react'
import { FaPlus } from 'react-icons/fa';
import Header from "../header/header";
import HeaderDropdown from "../header/header-dropdown/header-dropdown";
import { Resizable } from 're-resizable';
import Content from '../content/content';
import ContentAdd from '../content/content-add';
import { trpc } from '~/utils/trpc';

export default function Navigation(props: any) {
    const {data: user, refetch} = trpc.user.getWithContent.useQuery(props.user.id);

    const [headerDropdownVisibility, setHeaderDropdownVisibility] = useState(false);
    const [contentDropdownVisibility, setContentDropdownVisiblity] = useState(false);
    const [contentArray, setContentArray] = useState<any[]>([]);

    const contentDropdownMenu: any = useRef(null);
    const headerDropdownMenu: any = useRef(null);
    
    useEffect(() => {
        if (!contentArray.length && (user?.folders && user?.pages)) {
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

    function refetchContent() {
      refetch().then((updatedContent: any) => {
        const { data } = updatedContent;
        setContentArray([...data.folders, ...data.pages]);
    })
    }

    return (
        <Resizable
            minWidth={264}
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
                        <Header user={props.user} imgDimensions={{ height: '50', width: '50' }}/>
                    </button>
                    { headerDropdownVisibility && <HeaderDropdown user={props.user} userLogout={userLogout} /> }
                </header>

                <nav>
                    <Content user={props.user} content={contentArray} refetchContent={refetchContent} setMenuVisibility={setContentDropdownVisiblity}/>
                </nav>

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
                                user={props.user}
                                refetchContent={refetchContent}
                                setMenuVisibility={setContentDropdownVisiblity}
                            />
                        }
                    </div>
                </section>
            </aside>
        </Resizable>
    )
}
