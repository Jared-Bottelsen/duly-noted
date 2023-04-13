import { signOut } from 'next-auth/react';
import { useState, useRef, useEffect } from 'react'
import { FaPlus } from 'react-icons/fa';
import Header from "../header/header";
import HeaderDropdown from "../header/header-dropdown/header-dropdown";
import { Resizable } from 're-resizable';
import Content from '../content/content';
import ContentAddButton from '../content/content-add-button';

export default function Navigation(props: any) {
    const [headerDropdownVisibility, setHeaderDropdownVisibility] = useState(false);
    const [contentDropdownVisibility, setContentDropdownVisiblity] = useState(false);

    const contentDropdownMenu: any = useRef(null);
    const headerDropdownMenu: any = useRef(null);

    const testContent: any[] = [
        {
            id: 12345,
            name: 'Folder 1',
            isFolder: true,
            children: [
                {
                    id: 11223,
                    name: 'Folder 2',
                    isFolder: true,
                    children: [
                        {
                            id: 11222,
                            isFolder: false,
                        },
                        {
                            id: 12345,
                            name: 'Folder 3',
                            isFolder: true,
                            children: [
                                {
                                    id: 11223,
                                    name: 'Folder 4',
                                    isFolder: true,
                                    children: [
                                        {
                                            id: 11222,
                                            isFolder: false,
                                        }
                                    ]
                                }
                            ]
                        },
                    ]
                }
            ]
        },
        {
            id: 44332,
            isFolder: false,
        },
        {
            id: 43423,
            name: 'Folder 3',
            isFolder: true,
            children: [
                {
                    id: 54542,
                    isFolder: false,
                }
            ]
        }
    ]

    useEffect(() => {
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
    })

    function userLogout() {
        setHeaderDropdownVisibility(false);
        signOut();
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

                <section>
                    <Content content={testContent} />
                </section>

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
                            contentDropdownVisibility && <ContentAddButton/>
                        }
                    </div>
                </section>
            </aside>
        </Resizable>
    )
}