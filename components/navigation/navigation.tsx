import { signOut } from 'next-auth/react';
import { useState, useRef, useEffect } from 'react'
import { FaPlus } from 'react-icons/fa';
import Header from "../header/header";
import HeaderDropdown from "../header/header-dropdown/header-dropdown";
import PageFolder from '../page/page-folder';
import { Resizable } from 're-resizable';

export default function Navigation(props: any) {

    const [dropdownVisibility, setDropdownVisibility] = useState(false);
    const dropdownMenu: any = useRef(null);

    const [pages, setPages] = useState([0]);

    useEffect(() => {
        function closeDropdown(e: Event) {
            if (dropdownMenu.current && dropdownVisibility && !dropdownMenu.current.contains(e.target)) {
                setDropdownVisibility(false);
            }
        }

        document.addEventListener('mousedown', closeDropdown);

        return () => {
            document.removeEventListener('mousedown', closeDropdown);
        }
    })

    function userLogout() {
        setDropdownVisibility(false);
        signOut();
    }

    function addPage() {
        setPages([...pages, 1])
    }

    return (
        <Resizable
            minWidth={264}
            maxWidth={500}
        >
            <aside className="h-screen bg-dark-shade">
                <div ref={dropdownMenu}>
                    <button 
                        onClick={() => setDropdownVisibility(!dropdownVisibility)}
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
                    { dropdownVisibility && <HeaderDropdown user={props.user} userLogout={userLogout} /> }
                </div>
                <div>
                    {/* { pages.map((i) => <PageLink key={i} /> ) } */}
                    <PageFolder/>
                </div>
                <button
                    onClick={() => addPage()}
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
                    Add a Page
                </button>
            </aside>
        </Resizable>
    )
}