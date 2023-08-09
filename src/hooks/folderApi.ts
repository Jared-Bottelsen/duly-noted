import { ContentTypes, ContentActions } from "~/utils/content.enums";
import { trpc } from "~/utils/trpc";
import { useUserContext } from "./userContext";

interface IUseFolderApi {
    contentId: string;
    showChildren?: { number: boolean };
    setShowChildren?: Function | null;
    hideTripleDot?: Function | null;
    toggleEditMode?: Function | null;
}

const useFolderApi = ({
    contentId,
    showChildren,
    setShowChildren,
    hideTripleDot,
    toggleEditMode
}: IUseFolderApi) => {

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
            setShowChildren && setShowChildren({...showChildren, [contentId]: true})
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
            hideTripleDot && hideTripleDot(false);
        }
    });

    const updateFolderName = trpc.folder.renameFolder.useMutation({
        onSuccess: () => {
            refetchContent({
                contentType: ContentTypes.FOLDER,
                action: ContentActions.UPDATE,
                content: 'Folder Name Successfully Updated'      
            }
            )
            toggleEditMode && toggleEditMode(contentId);
        },

        onError: () => {
            refetchContent({
                contentType: ContentTypes.FOLDER,
                action: ContentActions.UPDATE,
                content: ''
            });
            toggleEditMode && toggleEditMode(contentId);
        }
    });

    return {
        createChildFolder,
        createFolder,
        updateFolderName
    }
}

export default useFolderApi;