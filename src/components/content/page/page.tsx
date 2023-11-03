import ConfirmDialog from "../../alerts/confirm";
import { ContentActions, ContentTypes } from "~/utils/content.enums";
import { FaFileAlt } from "react-icons/fa"
import { IconButton, useMediaQuery, useTheme } from "@mui/material";
import Link from "next/link";
import Router from "next/router";
import { trpc } from "~/utils/trpc";
import { createRef, useState } from "react";
import { useUserContext } from "~/hooks/userContext";
import PageActions from "./page-actions";
import { BsThreeDots } from "react-icons/bs";

interface PageLinkProps {
    id: string,
    link: { pathname: string, query: { user: any, pid: string } },
    name: string,
    togglePageEdit: Function
}

export default function PageLink({id, link, name, togglePageEdit}: PageLinkProps) {
    const [buttonsVisible, setButtonsVisible] = useState(false);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [actionsAnchorEl, setActionsAnchorEl] = useState<null | HTMLElement>(null);

    const tripleDotAnchor = createRef<HTMLDivElement>();

    const { refetchContent } = useUserContext()

    const theme = useTheme();

    const desktop = useMediaQuery(theme.breakpoints.up('lg'));  

    const handleShowActionsMenu = () => {
        setActionsAnchorEl(tripleDotAnchor.current as HTMLDivElement);
    }

    const deleteMutation = trpc.page.deletePage.useMutation({
        onSuccess: () => {
            refetchContent({
                contentType: ContentTypes.PAGE,
                action: ContentActions.DELETE,
                content: 'Page Deleted Successfully!'
            })

            if (Router.asPath.includes(id)) {
                Router.push('/');
            }
        },

        onError: () => {
            refetchContent({
                ContentType: ContentTypes.PAGE,
                action: ContentActions.DELETE,
                content: ''
            })
        }
    });

    function deletePage() {
        deleteMutation.mutate(id);
    }

    return (
        <>
            <div
                onMouseEnter={() => setButtonsVisible(true)}
                onMouseLeave={() => setButtonsVisible(false)}
                className="flex h-8"
            >
                <Link href={link} className="w-full p-0">
                    <div
                        className='
                            flex
                            items-center
                            gap-2
                            text-light-teal
                            text-xl'
                    >
                        <FaFileAlt />
                        <p>{name}</p>  
                    </div>
                </Link>
                <div ref={tripleDotAnchor} className="text-xl w-10 flex justify-center items-center">
                        {
                            (buttonsVisible || !desktop) &&
                                <IconButton onClick={() => handleShowActionsMenu()}>
                                    <BsThreeDots className="text-light-teal"/>
                                </IconButton>
                        }
                    <PageActions
                        pageActionsAnchor={actionsAnchorEl}
                        setPageActionsAnchor={setActionsAnchorEl}
                        deleteFunction={setIsDialogOpen}
                        pageId={id}
                        setIsTripleDotShowing={setButtonsVisible}
                        togglePageEdit={togglePageEdit}
                        
                    />
                </div>
            </div>
            <ConfirmDialog
                isDialogOpen={isDialogOpen}
                setIsDialogOpen={setIsDialogOpen}
                closeAction={deletePage}
                dialogTitle="Really Delete Page?"
                dialogBody="Are you sure you wish to delete this page? This operation cannot be undone."
            />
        </>
    )
}