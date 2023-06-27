import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogContentText,
    DialogTitle
} from "@mui/material";

    export default function ConfirmDialog({
        closeAction,
        dialogTitle,
        dialogBody,
        isDialogOpen,
        setIsDialogOpen
    }) {

        const handleClose = () => {
            setIsDialogOpen(false);
            closeAction();
        }

        return (
            <div>
                <Dialog
                    open={isDialogOpen}
                    onClose={() => setIsDialogOpen(false)}
                    aria-labelledby="confirm-dialog-title"
                    aria-describedby="confirm-dialog-description"
                >
                    <DialogTitle id="confirm-dialog-title">
                        { dialogTitle }
                    </DialogTitle>
                    <DialogContent>
                        <DialogContentText id="confirm-dialog-description">
                            { dialogBody }
                        </DialogContentText>
                    </DialogContent>
                    <DialogActions>
                        <Button color="inherit" variant="outlined" onClick={() => setIsDialogOpen(false)}>
                            CANCEL
                        </Button>
                        <Button color="error" variant="contained" onClick={handleClose}>
                            DELETE
                        </Button>
                    </DialogActions>
                </Dialog>
            </div>
        )
    }