import { Button, Input, InputLabel, Menu, MenuItem, MenuList, Paper } from "@mui/material";
import { ChangeEvent, useState } from "react";
import { ContentActions, ContentTypes } from "~/utils/content.enums";
import { FaFileAlt, FaFolderOpen } from "react-icons/fa";
import { trpc } from "~/utils/trpc";
import { useUserContext } from "~/hooks/userContext";

export interface ContentAddProps {
    contentId: string,
    refetchContent: Function,
    setShowChildren?: Function,
    showChildren?: {number: boolean},
    contentAddAnchor?: HTMLElement | null,
    setContentAddAnchor?: Function | null,
    hideTripleDot?: Function | null
}

export default function ContentAdd({
    contentId,
    refetchContent,
    setShowChildren,
    showChildren,
    contentAddAnchor,
    setContentAddAnchor,
    hideTripleDot
}: ContentAddProps) {

    const [isFolder, setIsFolder] = useState<boolean>(false);
    const [isPage, setIsPage] = useState<boolean>(false);
    const [contentName, setContentName] = useState<string>('');
    const [isValidationError, setIsValidationError] = useState(false);
    const open = Boolean(contentAddAnchor);

    const { currentUser } = useUserContext();

    const handleClose = () => {
        if (setContentAddAnchor) setContentAddAnchor(null);
        if (hideTripleDot) hideTripleDot(false);

        setTimeout(() => {
            setIsFolder(false);
            setIsPage(false);
        }, 500)
    }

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
            if (setShowChildren) {
            setShowChildren({...showChildren, [contentId]: true})
            }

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
            if (hideTripleDot) hideTripleDot(false);
        }
    })
    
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

            if (setShowChildren) {
            setShowChildren({...showChildren, [contentId]: true})
            }
        },
        
        onError: () => {
            refetchContent({
            contentType: ContentTypes.PAGE,
            action: ContentActions.CREATE,
            content: ''
            })
        },

        onSettled: () => {
            if (hideTripleDot) hideTripleDot(false);
        }
    })

    function addContent(contentName: string) {

        if (isValidationError || !contentName) return;

        if (isFolder) {
        if (contentId) {
            createChildFolder.mutate({
                name: contentName,
                isFolder: true,
                id: contentId
            })

        } else {
            createFolder.mutate({
                name: contentName,
                isFolder: true,
                userId: currentUser.id
            })
        }
        } else if (isPage) {
        if (contentId) {
            createChildPage.mutate({
                name: contentName,
                isFolder: false,
                folderId: contentId,
            })

        } else {
            createPage.mutate({
                name: contentName,
                isFolder: false,
                userId: currentUser.id
            })
        }
        }
        setTimeout(() => {
            setIsFolder(false);
            setIsPage(false);
        }, 500)
        if (setContentAddAnchor) setContentAddAnchor(null);
    }

    const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setIsValidationError(false);

        setContentName(e.target.value);

        if (e.target.validity.patternMismatch) {
            setIsValidationError(true);
        }
    }

    return (
        <Menu
            anchorEl={contentAddAnchor}
            id="content-add-menu"
            open={open}
            onClose={handleClose}
            PaperProps={{
                elevation: 0,
                sx: {
                    overflow: 'visible',
                    filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.32))',
                    width: '250px',
                    backgroundColor: 'gray',
                    color: 'rgb(230 244 241)',
                },
            }}
        >
            {
            (!isFolder && !isPage) &&
                <MenuList sx={{display: 'flex', alignItems: 'center', flexDirection: 'column'}}>
                    <MenuItem sx={{width: '100%'}}>
                        <Button
                            onClick={() => setIsFolder(true)}
                            fullWidth={true}
                            variant="contained"
                            color="info"
                            className="flex gap-4"
                        >
                            <FaFolderOpen/>
                            Add Folder
                        </Button>
                    </MenuItem>
                    <MenuItem sx={{width: '100%'}}>
                        <Button
                            onClick={() => setIsPage(true)}
                            fullWidth={true}
                            variant="contained"
                            color="info"
                            className="flex gap-4"
                        >
                            <FaFileAlt/>
                            Add a Page
                        </Button>
                    </MenuItem>
                </MenuList>
            }

            {
            (isFolder || isPage) && 
                <MenuList>
                    <Paper sx={{backgroundColor: 'gray'}} elevation={0}>
                        <form onSubmit={() => event?.preventDefault()} className="flex flex-col items-center">
                            <div className="w-4/5">
                                <InputLabel
                                    sx={{color: 'rgb(230 244 241)'}}
                                    htmlFor="content-name-input"
                                >
                                    {isFolder ? 'Folder' : 'Page'} Name
                                </InputLabel>
                                <Input
                                    sx={{color: 'rgb(230 244 241)', width: '100%'}}
                                    id="content-name-input"
                                    onChange={(e) => handleInputChange(e)}
                                    error={isValidationError}
                                    inputProps={{
                                        pattern: "[a-zA-Z0-9_ ]{0,20}",
                                        title: "Alphanumeric Only up to 15 Characters"
                                    }}
                                ></Input>
                                {
                                    isValidationError &&
                                    <span className="text-sm float-right" style={{color: 'red'}}>Valid input required</span>
                                }
                                <Button
                                    onClick={() => addContent(contentName)}
                                    fullWidth={true}
                                    variant="contained"
                                    sx={{marginTop: '1rem'}}
                                >
                                    Submit
                                </Button>
                            </div>
                        </form>
                    </Paper>
                </MenuList>
            }
        </Menu>
    )
    }
