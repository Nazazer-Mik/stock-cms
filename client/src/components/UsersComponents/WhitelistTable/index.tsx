import { FormEvent, useEffect, useState } from "react";
import PaginatedTable from "../../PaginatedTable";
import { StyledButton } from "../../StyledButton";
import BodySection from "../../BodySection";
import {
  DEFAULT_TABLE_OPTIONS,
  getDateTime,
  ITableOptions,
} from "../../../utils";
import $api from "../../../http/axios-client";
import { useDebounce } from "@uidotdev/usehooks";
import EmailIcon from "@mui/icons-material/Email";
import AddIcon from "@mui/icons-material/Add";
import StyledDialog from "../../StyledDialog";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import DialogContentText from "@mui/material/DialogContentText";
import TextField from "@mui/material/TextField";
import CredentialsValidator from "../../../services/cred-val-service";
import { ValidationError } from "yup";
import AlertDialog from "../../AlertDialog";
import Bin from "../../Bin";
import { usePopup } from "../../PopupWindow";
import { AxiosError } from "axios";
import { IEmail } from "../../../models/IEmail";
import { useUsersStore } from "../../../store/users-store";

export default function WhitelistTable() {
  const {
    emails,
    emailsOptions,
    setEmailPage,
    setEmailSearch,
    fetchEmailData,
  } = useUsersStore();

  const showPopup = usePopup();

  const emailsTableHeader = [
    "Email address",
    "Added by",
    "Date added",
    "Actions",
  ];
  const emailsArray = emails.length
    ? emails.map((e) => [
        e.email,
        e.addedBy,
        getDateTime(e.dateAdded),
        <Bin deleteFunction={() => openRemDialog(e.email)} />,
      ])
    : null;

  // Remove Email dialog setup
  const [remDialogOpen, setRemDialogOpen] = useState(false);
  const [emailToDelete, setEmailToDelete] = useState("");

  const openRemDialog = (email: string) => {
    setEmailToDelete(email);
    setRemDialogOpen(true);
  };

  const closeRemDialog = () => {
    setRemDialogOpen(false);
    setEmailToDelete("");
  };

  const deleteEmail = async () => {
    try {
      await $api.delete("users/whitelist", {
        data: {
          email: emailToDelete,
        },
      });
      await fetchEmailData();

      closeRemDialog();
      showPopup("Email successfully deleted!", "SUCCESS");
    } catch (e) {
      console.log(e);
    }
  };

  // Add Email dialog setup
  const [dialogOpen, setDialogOpen] = useState(false);
  const [errorText, setErrorText] = useState("");

  const addEmail = async (e: FormEvent<HTMLFormElement>) => {
    try {
      e.preventDefault();

      const formData = new FormData(e.currentTarget);
      const email = (formData.get("email") as string).trim();

      // Validate email syntax
      CredentialsValidator.validateEmail(email);

      await $api.post("users/whitelist", {
        email,
      });
      await fetchEmailData();

      onDialogClose();
      showPopup("Email successfully added!", "SUCCESS");
    } catch (e) {
      if (e instanceof ValidationError) {
        setErrorText(e.message);
      } else if (e instanceof AxiosError) {
        if (e.status === 400) {
          setErrorText((e.response as any).data.fieldInfo);
        } else {
          console.log(e);
        }
      }
    }
  };

  const onDialogClose = () => {
    setDialogOpen(false);
    setErrorText("");
  };

  return (
    <>
      <BodySection
        title="Email Whitelist"
        description="Manage email addresses allowed for registration"
        icon={<EmailIcon />}
        searchPlaceholder="Search emails..."
        searchValue={emailsOptions.search}
        setSearchValue={setEmailSearch}
      >
        <div className="button-panel">
          <StyledButton
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => setDialogOpen(true)}
          >
            Add Email
          </StyledButton>
        </div>
        <PaginatedTable
          headers={emailsTableHeader}
          data={emailsArray}
          pages={emailsOptions.pagesTotal}
          keyIndex={0}
          page={emailsOptions.pageNumber}
          setPage={setEmailPage}
        />
      </BodySection>
      <StyledDialog
        title="Add email address to whitelist"
        open={dialogOpen}
        onClose={onDialogClose}
      >
        <DialogContent sx={{ paddingBottom: 0 }}>
          <DialogContentText>
            Please enter the email address you would like to add here:
          </DialogContentText>
          <form onSubmit={addEmail}>
            <TextField
              autoFocus
              margin="dense"
              id="whitelist-email"
              name="email"
              label="Email Address"
              type="text"
              fullWidth
              variant="standard"
            />
            <p className="error">{errorText}</p>
            <DialogActions>
              <StyledButton onClick={onDialogClose} variant="outlined">
                Cancel
              </StyledButton>
              <StyledButton type="submit" variant="outlined">
                Submit
              </StyledButton>
            </DialogActions>
          </form>
        </DialogContent>
      </StyledDialog>
      <AlertDialog
        title="Are you sure you want to delete this email from whitelist?"
        open={remDialogOpen}
        onClose={() => setRemDialogOpen(false)}
        onSubmit={deleteEmail}
      />
    </>
  );
}
