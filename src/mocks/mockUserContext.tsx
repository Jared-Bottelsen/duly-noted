import { ContentTypes, ContentActions, ContentAlertType } from "~/utils/content.enums";
import React, { useEffect, useState } from "react";
import { useSession } from "next-auth/react";

interface AlertOptions {
    contentType: ContentTypes,
    action: ContentActions,
    content: string
}

const userContext = React.createContext<any>({
    currentUser: {},
    currentUserContent: [],
    refetchContent: Function
});

export default function UserContext({ children }) {
    const { data : userSession } = useSession();
    const [currentUserContent, setCurrentUserContent] = useState<any[]>([]);

    const currentUserId = userSession ? userSession.user.id : '';

    // eslint-disable-next-line react-hooks/exhaustive-deps
    const currentUser: any = {
        folders: [],
        pages: []
    }

    useEffect(() => {
        if (!currentUserContent.length && (currentUser?.folders.length || currentUser?.pages.length)) {
            setCurrentUserContent([...currentUser.folders, ...currentUser.pages])
          }
    }, [currentUserContent, currentUser]);


    const refetchContent = () => {};

    return (
        <userContext.Provider
            value={{
                currentUser: currentUser,
                currentUserContent: currentUserContent,
                refetchContent: refetchContent,
            }}>
                {children}
        </userContext.Provider>
    )
}

export const useUserContext = () => React.useContext(userContext);