import { Alert, Snackbar } from "@mui/material";

export default function ActionSnackbar({ alertOpen, alertType, content, setAlertOpen }) {
    const handleClose = () => {
        setAlertOpen(false);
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