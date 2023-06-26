import { Alert, Snackbar } from "@mui/material";
import { ContentAlertType } from "~/utils/content.enums";

export default function ActionSnackbar({ alertOpen, alertType, content, setAlertOpen }) {
    const handleClose = () => {
        setAlertOpen({
            isOpen: false,
            content: '',
            type: ContentAlertType.SUCCESS
        });
    }

    return (
        <Snackbar
            anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
            open={alertOpen} autoHideDuration={3000}
            onClose={handleClose}
        >
            <Alert severity={alertType}>{content}</Alert>
        </Snackbar>
    )
}