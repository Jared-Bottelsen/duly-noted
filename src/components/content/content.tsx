import ContentEdit from "./content-edit";
import Folder from "./folder/folder";
import Page from "./page/page"
import { useRouter } from "next/router";
import { useState } from "react"

export default function Content({ content }) {
    const [showChildren, setShowChildren] = useState({});
    const [isFolderEditMode, setIsFolderEditMode] = useState({});
    const [isPageEditMode, setIsPageEditMode] = useState({});
    const router = useRouter();

    const toggleChildren = (id) => {
        setShowChildren({ ...showChildren, [id]: !showChildren[id] });
    };

    const toggleFolderEdit = (id: number) => {
        setIsFolderEditMode({ ...isFolderEditMode, [id]: !isFolderEditMode[id]})
    }

    const togglePageEdit = (id: number) => { 
        setIsPageEditMode({ ...isPageEditMode, [id]: !isPageEditMode[id]})
    }

    return (
        <>
            <div className="pl-4 w-full">
                {
                content.map((folders) => {
                    return (
                        <div key={folders.id}>
                            {
                                (folders.isFolder && !isFolderEditMode[folders.id]) &&
                                    <Folder
                                        toggle={toggleChildren}
                                        toggleFolderEdit={toggleFolderEdit}
                                        setShowChildren={setShowChildren}
                                        showChildren={showChildren}
                                        folder={folders}
                                        id={folders.id}
                                    />
                            }
                            {
                                (folders.isFolder && isFolderEditMode[folders.id]) &&
                                    <ContentEdit
                                        toggleEditMode={toggleFolderEdit}
                                        currentName={folders.name}
                                        contentId={folders.id}
                                        isFolder={folders.isFolder}
                                    />
                            }
                            {
                                (!folders.folders?.length && !folders.pages?.length) &&
                                    <div
                                        className="border-l-2 border-light-teal ml-1"
                                        style={{ display: !showChildren[folders.id] ? "none" : "block" }}
                                    >
                                        <p className="ml-4 text-light-teal italic">
                                            No Content in Folder
                                        </p>
                                    </div>
                            }
                            {
                                folders.folders &&
                                    <div
                                        className="border-l-2 border-light-teal border-spacing-1 ml-1"
                                        style={{ display: !showChildren[folders.id] ? "none" : "block" }}
                                    >
                                        <Content
                                            content={[...folders?.folders, ...folders?.pages]}
                                        />
                                    </div>
                            }
                        </div>
                    )
                })
                }
            </div>

            <div className="pl-4 mt-1">
                {
                    content.map((pages) => {
                        return (
                            <div key={pages.id}>
                                {
                                    (!pages.isFolder && !isPageEditMode[pages.id]) &&
                                        <Page
                                            link={{
                                                pathname: '/[user]/page/[pid]',
                                                query: { user: router.query.user, pid: pages.id }
                                            }}
                                            name={pages.name}
                                            id={pages.id}
                                            togglePageEdit={togglePageEdit}
                                        />

                                }
                                {
                                    (!pages.isFolder && isPageEditMode[pages.id]) &&
                                        <ContentEdit
                                            toggleEditMode={togglePageEdit}
                                            currentName={pages.name}
                                            contentId={pages.id}
                                            isFolder={pages.isFolder}
                                        />
                                }
                            </div>
                        )
                    })
                }
            </div>
        </>
    )
}
