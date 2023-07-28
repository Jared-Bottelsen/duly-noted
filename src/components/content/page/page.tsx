import ConfirmDialog from "../../alerts/confirm";
import { ContentActions, ContentTypes } from "~/utils/content.enums";
import { FaFileAlt, FaTrashAlt } from "react-icons/fa"
import { IconButton, useMediaQuery, useTheme } from "@mui/material";
import Link from "next/link";
import Router from "next/router";
import { trpc } from "~/utils/trpc";
import { useState } from "react";
import { useUserContext } from "~/hooks/userContext";

interface PageLinkProps {
    id: string,
    link: { pathname: string, query: { user: any, pid: string } },
    name: string,
}

export default function PageLink({id, link, name}: PageLinkProps) {
    const [buttonsVisible, setButtonsVisible] = useState(false);
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const { refetchContent } = useUserContext()

    const theme = useTheme();
    const desktop = useMediaQuery(theme.breakpoints.up('lg'));  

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
                className="flex h-8 justify-between items-center"
            >
                <Link href={link} className="w-full">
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
                {
                    (buttonsVisible || !desktop) &&
                        <IconButton
                            sx={{
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                fontSize: '1.2rem',
                                padding: '8px 0'
                            }}
                            onClick={() => setIsDialogOpen(true)}
                        >
                            <FaTrashAlt className="text-light-teal mr-2"/>
                        </IconButton>
                }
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