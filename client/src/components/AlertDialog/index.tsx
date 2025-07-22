import DialogActions from "@mui/material/DialogActions";
import StyledDialog from "../StyledDialog";
import { StyledButton } from "../StyledButton";

interface IAlertDialogProps {
  title: string;
  open: boolean;
  onClose: () => void;
  onSubmit: () => any;
}

export default function AlertDialog({
  title,
  open,
  onClose,
  onSubmit,
}: IAlertDialogProps) {
  return (
    <StyledDialog title={title} open={open} onClose={onClose}>
      <DialogActions>
        <StyledButton onClick={onClose} variant="outlined">
          Cancel
        </StyledButton>
        <StyledButton onClick={onSubmit} variant="outlined">
          OK
        </StyledButton>
      </DialogActions>
    </StyledDialog>
  );
}
