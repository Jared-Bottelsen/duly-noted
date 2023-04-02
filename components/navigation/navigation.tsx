import { signOut } from 'next-auth/react';
import { useState, useRef, useEffect } from 'react'
import { FaPlus } from 'react-icons/fa';
import Header from "../header/header";
import HeaderDropdown from "../header/header-dropdown/header-dropdown";

export default function Navigation(props: any) {

    const [dropdownVisibility, setDropdownVisibility] = useState(false);
    const dropdownMenu: any = useRef(null);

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

    return (
        <aside className="h-screen w-64 bg-dark-shade">
            <div ref={dropdownMenu}>
                <button 
                    onClick={() => setDropdownVisibility(!dropdownVisibility)}
                    className="
                        flex
                        justify-center
                        w-full
                        hover:bg-main
                        hover:bg-opacity-40
                        p-3
                        h-20"
                    >
                    <Header user={props.user} imgDimensions={{ height: '50', width: '50' }}/>
                </button>
                { dropdownVisibility && <HeaderDropdown user={props.user} userLogout={userLogout} /> }
            </div>
            <div>
                <button 
                    className='
                        flex
                        items-center
                        justify-center
                        gap-4
                        w-full
                        text-light-teal
                        hover:bg-main 
                        hover:bg-opacity-40
                        p-3'
                    >
                    <FaPlus />
                    Add a Page
                </button>
            </div>
        </aside>
    )
}