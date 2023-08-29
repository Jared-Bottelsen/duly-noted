import { ContentTypes, ContentActions } from "~/utils/content.enums"
import { trpc } from "~/utils/trpc"
import { useUserContext } from "./userContext"

interface IUsePageApi {
    contentId: string;
    hideTripleDot?: Function | null;
    showChildren?: { number: boolean };
    setShowChildren?: Function | null;
    toggleEditMode?: Function | null;
}

const usePageApi = ({
    contentId,
    hideTripleDot,
    showChildren,
    setShowChildren,
    toggleEditMode
}: IUsePageApi) => {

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

            setShowChildren && setShowChildren({...showChildren, [contentId]: true})
        },
        
        onError: () => {
            refetchContent({
                contentType: ContentTypes.PAGE,
                action: ContentActions.CREATE,
                content: ''
            })
        },

        onSettled: () => {
           hideTripleDot && hideTripleDot(false);
        }
    })

    const updatePageName = trpc.page.renamePage.useMutation({
        onSuccess: () => {
            refetchContent({
                contentType: ContentTypes.PAGE,
                action: ContentActions.UPDATE,
                content: 'Page Name Successfully Updated'
            });
            toggleEditMode && toggleEditMode(contentId);
        },
        onError: () => {
            refetchContent({
                contentType: ContentTypes.PAGE,
                action: ContentActions.UPDATE,
                content: ''
            });
            toggleEditMode && toggleEditMode(contentId);
        }
    });

    const updatePageContent = trpc.page.updatePageContent.useMutation({
        onSuccess: () => {
            refetchContent({
                contentType: ContentTypes.PAGE,
                action: ContentActions.UPDATE,
                content: 'Page Content Successfully Updated'
            });
        },
        onError: () => {
            refetchContent({
                contentType: ContentTypes.PAGE,
                action: ContentActions.UPDATE,
                content: ''
            });
        }
    });

    return {
        createChildPage,
        createPage,
        updatePageName,
        updatePageContent
    }
}

export default usePageApi;