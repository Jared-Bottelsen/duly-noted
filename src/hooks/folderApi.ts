import { ContentTypes, ContentActions } from "~/utils/content.enums";
import { trpc } from "~/utils/trpc";
import { useUserContext } from "./userContext";

const useFolderApi = ({contentId, showChildren, setShowChildren, hideTripleDot}) => {

    const { refetchContent } = useUserContext();

    const createFolder = trpc.folder.create.useMutation({
        onSuccess: () => {
            refetchContent({
                contentType: ContentTypes.FOLDER,
                action: ContentActions.CREATE,
                content: 'Folder Successfully Created!'
            }) 
        },
        
        onError: () => {
            refetchContent({
                contentType: ContentTypes.FOLDER,
                action: ContentActions.CREATE,
                content: ''
            })
        }
    });

    const createChildFolder = trpc.folder.createChildFolder.useMutation({
        onSuccess: () => {   
            setShowChildren({...showChildren, [contentId]: true})
            refetchContent({
                contentType: ContentTypes.FOLDER,
                action: ContentActions.CREATE,
                content: 'Child Folder Successfully Created!'
            })
        },
        
        onError: () => {
            refetchContent({
                contentType: ContentTypes.FOLDER,
                action: ContentActions.CREATE,
                content: ''
            })
        },

        onSettled: () => {
            hideTripleDot(false);
        }
    })

    return {
        createChildFolder,
        createFolder,
    }
}

export default useFolderApi;