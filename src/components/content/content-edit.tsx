import { AiOutlineCheck } from 'react-icons/ai';
import { IconButton, Input } from "@mui/material";
import { ChangeEvent, useState } from "react";
import { ContentActions, ContentTypes } from "~/utils/content.enums";
import { RxCross1 } from 'react-icons/rx';
import { trpc } from "~/utils/trpc";
import { FaFolderOpen } from 'react-icons/fa';
import { useUserContext } from '~/hooks/userContext';

export default function ContentEdit({
    folderId,
    currentName,
    toggleEditMode,
}) {
    const [isValidationError, setIsValidationError] = useState(false);
    const [folderName, setFolderName] = useState(currentName);
    const { refetchContent } = useUserContext();

    const updateFolderName = trpc.folder.renameFolder.useMutation({
        onSuccess: () => {
            refetchContent({
                contentType: ContentTypes.FOLDER,
                action: ContentActions.UPDATE,
                content: 'Folder Name Successfully Updated'      
            }
            )
            toggleEditMode(folderId);
        },

        onError: () => {
            refetchContent({
                contentType: ContentTypes.FOLDER,
                action: ContentActions.UPDATE,
                content: ''
            });
            toggleEditMode(folderId);
        }
    });

    const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setIsValidationError(false);
    
        setFolderName(e.target.value);
    
        if (e.target.validity.patternMismatch) {
           setIsValidationError(true);
        }
      }

    const changeFolderName = (name: string) => {
        if (!name || name === currentName) {
            toggleEditMode(folderId);
            return
        } else if (isValidationError) {
            return;
        }

        updateFolderName.mutate({id: folderId, name: name});
    }

    const cancelEdit = () => {
        toggleEditMode(folderId);
    }

    return (
        <>
            <div className="flex justify-between">
                <div className='flex items-center text-xl gap-2 w-full'>
                    <FaFolderOpen className='text-main'/>
                    <Input
                        sx={{color: 'rgb(230 244 241)', fontSize: '1.25rem'}}
                        autoFocus={true}
                        fullWidth={true}
                        onChange={(e) => handleInputChange(e)}
                        error={isValidationError}
                        value={folderName}
                        inputProps={{
                            pattern: "[a-zA-Z0-9_ ]{0,20}",
                            title: "Alphanumeric Only up to 15 Characters"
                        }}
                    />
                </div>
                <div className='flex justify-around items-center w-12'>
                    <IconButton
                        sx={{
                            fontSize: "1rem",
                            color: "rgb(230 244 241)",
                            padding: "0"
                        }}
                        disableRipple={true}
                        onClick={() => changeFolderName(folderName)}
                    >
                        <AiOutlineCheck/>
                    </IconButton>
                    <IconButton
                        sx={{
                            fontSize: "1rem",
                            color: "rgb(230 244 241)",
                            padding: "0"
                        }}
                        disableRipple={true}
                        onClick={() => cancelEdit()}
                    >
                        <RxCross1/>
                    </IconButton>
                </div>
            </div>
        </>
    )
}