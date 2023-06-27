import { atom } from 'jotai';
import { ContentAlertType } from "~/utils/content.enums";

export interface SnackbarOptions {
    isOpen: boolean,
    type: ContentAlertType | null,
    content: string
}

export const snackbarOptions = atom<SnackbarOptions>({
    isOpen: false,
    type: null,
    content: ''
})