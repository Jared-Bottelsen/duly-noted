import { useSession } from "next-auth/react";
import React, { useEffect, useState } from "react";
import { trpc } from "~/utils/trpc";

const userContext = React.createContext<any>({
    currentUser: {},
    currentUserContent: [],
    refetch: null,
    setCurrentUserContent: null
})

export default function UserContext({ children }) {
    const { data : userSession } = useSession();
    const [currentUserContent, setCurrentUserContent] = useState<any[]>([]);

    let currentUserId = userSession ? userSession.user.id : '';

    const {data: currentUser, refetch} = trpc.user.getWithContent.useQuery(currentUserId);

    useEffect(() => {
        if (!currentUserContent.length && (currentUser?.folders.length || currentUser?.pages.length)) {
            setCurrentUserContent([...currentUser.folders, ...currentUser.pages])
          }
    }, [currentUserContent, currentUser])

    return (
        <userContext.Provider
            value={{
                currentUser: currentUser,
                currentUserContent: currentUserContent,
                refetch: refetch,
                setCurrentUserContent: setCurrentUserContent}}>
            {children}
        </userContext.Provider>
    )
}

export const useUserContext = () => React.useContext(userContext);