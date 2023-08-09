import { AiOutlineCheck } from 'react-icons/ai';
import { ChangeEvent, useState } from "react";
import { FaFileAlt, FaFolderOpen } from 'react-icons/fa';
import { IconButton, Input } from "@mui/material";
import { RxCross1 } from 'react-icons/rx';
import usePageApi from '~/hooks/pageApi';
import useFolderApi from '~/hooks/folderApi';

export default function ContentEdit({
    contentId,
    isFolder,
    currentName,
    toggleEditMode,
}) {
    const [isValidationError, setIsValidationError] = useState(false);
    const [contentName, setContentName] = useState(currentName);

    const { updatePageName } = usePageApi({
        contentId,
        toggleEditMode
    });

    const { updateFolderName } = useFolderApi({
        contentId,
        toggleEditMode
    });

    const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setIsValidationError(false);
    
        setContentName(e.target.value);
    
        if (e.target.validity.patternMismatch) {
           setIsValidationError(true);
        }
      }

    const changeFolderName = (name: string) => {
        if (!name || name === currentName) {
            toggleEditMode(contentId);
            return
        } else if (isValidationError) {
            return;
        }
        updateFolderName.mutate({id: contentId, name: name});
    };

    const changePageName = (name: string) => {
        if (!name || name === currentName) {
            toggleEditMode(contentId);
            return
        } else if (isValidationError) {
            return;
        }
        updatePageName.mutate({id: contentId, name: name});
    };

    const cancelEdit = () => {
        toggleEditMode(contentId);
    }

    return (
        <>
            <div className="flex justify-between">
                <div className='flex items-center text-xl gap-2 w-full'>
                    {
                        isFolder &&
                        <FaFolderOpen className='text-main'/>
                    }
                    {
                        !isFolder &&
                        <FaFileAlt className='text-light-teal'/>
                    }
                    <Input
                        sx={{color: 'rgb(230 244 241)', fontSize: '1.25rem'}}
                        autoFocus={true}
                        fullWidth={true}
                        onChange={(e) => handleInputChange(e)}
                        error={isValidationError}
                        value={contentName}
                        inputProps={{
                            pattern: "[a-zA-Z0-9_ ]{0,20}",
                            title: "Alphanumeric Only up to 15 Characters",
                            style: {
                                padding: '2px',
                            }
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
                        onClick={() => isFolder ? changeFolderName(contentName) : changePageName(contentName)}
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