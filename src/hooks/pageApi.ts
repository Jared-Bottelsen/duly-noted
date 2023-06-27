import { ContentTypes, ContentActions } from "~/utils/content.enums"
import { trpc } from "~/utils/trpc"
import { useUserContext } from "./userContext"

const usePageApi = ({ contentId, hideTripleDot, showChildren, setShowChildren}) => {

    const { refetchContent } = useUserContext();

    const createPage = trpc.page.create.useMutation({
        onSuccess: () => {
            refetchContent({
                contentType: ContentTypes.PAGE,
                action: ContentActions.CREATE,
                content: 'Page Successfully Created'
            })
        },
        
        onError: () => {
            refetchContent({
                contentType: ContentTypes.PAGE,
                action: ContentActions.CREATE,
                content: ''
            })
        }
    })

    const createChildPage = trpc.page.createChildPage.useMutation({
        onSuccess: () => {
            refetchContent({
                contentType: ContentTypes.PAGE,
                action: ContentActions.CREATE,
                content: 'Child Page Successfully Created'
            })

            setShowChildren({...showChildren, [contentId]: true})
        },
        
        onError: () => {
            refetchContent({
                contentType: ContentTypes.PAGE,
                action: ContentActions.CREATE,
                content: ''
            })
        },

        onSettled: () => {
            hideTripleDot(false);
        }
    })

    return {
        createChildPage,
        createPage
    }
}

export default usePageApi;