import { ContentTypes, ContentActions, ContentAlertType } from "~/utils/content.enums";
import React, { useEffect, useState } from "react";
import { snackbarOptions } from "./snackbarState";
import { trpc } from "~/utils/trpc";
import { useAtom } from 'jotai';
import { useSession } from "next-auth/react";

interface AlertOptions {
    contentType: ContentTypes,
    action: ContentActions,
    content: string
}

const userContext = React.createContext<any>({
    currentUser: {},
    currentUserContent: [],
    refetch: null,
    setCurrentUserContent: null
});

export default function UserContext({ children }) {
    const { data : userSession } = useSession();
    const [currentUserContent, setCurrentUserContent] = useState<any[]>([]);

    const currentUserId = userSession ? userSession.user.id : '';

    const { data: currentUser, refetch } = trpc.user.getWithContent.useQuery(currentUserId);

    const [, setAlertOptions] = useAtom(snackbarOptions)

    useEffect(() => {
        if (!currentUserContent.length && (currentUser?.folders.length || currentUser?.pages.length)) {
            setCurrentUserContent([...currentUser.folders, ...currentUser.pages])
          }
    }, [currentUserContent, currentUser]);


    const refetchContent = (alertOptions?: AlertOptions) => {
        refetch().then((updatedContent: any) => {
            const { data } = updatedContent;
                setCurrentUserContent([...data.folders, ...data.pages]);
                if (alertOptions) {
                    setAlertOptions({
                        isOpen: true,
                        type: ContentAlertType.SUCCESS,
                        content: alertOptions.content
                    })
                }
            }).catch(() => {
                if (alertOptions) {
                    setAlertOptions({
                        isOpen: true,
                        type: ContentAlertType.ERROR,
                        content: `Failed to ${alertOptions.action} ${alertOptions.contentType}, please try again`
                    })
                }
        })
    }

    return (
        <userContext.Provider
            value={{
                currentUser: currentUser,
                currentUserContent: currentUserContent,
                refetch: refetch,
                refetchContent: refetchContent,
                setCurrentUserContent: setCurrentUserContent}}>
            {children}
        </userContext.Provider>
    )
}

export const useUserContext = () => React.useContext(userContext);