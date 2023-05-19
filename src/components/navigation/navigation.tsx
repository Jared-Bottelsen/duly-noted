import { signOut } from 'next-auth/react';
import { useState, useRef, useEffect } from 'react'
import { FaPlus } from 'react-icons/fa';
import Header from "../header/header";
import HeaderDropdown from "../header/header-dropdown/header-dropdown";
import { Resizable } from 're-resizable';
import Content from '../content/content';
import ContentAdd from '../content/content-add';
import { testContent } from '../content/test-content';
import { IContent }  from '../content/contentTypes'
import { trpc } from '~/utils/trpc';

export default function Navigation(props: any) {
    const [headerDropdownVisibility, setHeaderDropdownVisibility] = useState(false);
    const [contentDropdownVisibility, setContentDropdownVisiblity] = useState(false);
    const [contentArray, setContentArray] = useState<IContent[]>(testContent);

    const contentDropdownMenu: any = useRef(null);
    const headerDropdownMenu: any = useRef(null);

    const testing = trpc.folderRouter.create.useQuery({
      name: 'Value',
        isFolder: true,
      parentId: '12345',
      children: [
        {
          name: 'The Name',
          isFolder: false,
          parentId: '12345',
          folderId: '11234'
        }
      ]
    });
    console.log(testing.data)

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

                <nav>
                    <Content content={contentArray} />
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
                                addNewContent={setContentArray}
                                contentArray={contentArray}
                            />
                        }
                    </div>
                </section>
            </aside>
        </Resizable>
    )
}
