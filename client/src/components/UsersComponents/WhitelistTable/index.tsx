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

interface IEmail {
  email: string;
  addedBy: string;
  dateAdded: string;
}

export default function WhitelistTable() {
  const showPopup = usePopup();
  const [emailsData, setEmailsData] = useState<{
    emails: IEmail[];
    options: ITableOptions;
  }>({ emails: [], options: { ...DEFAULT_TABLE_OPTIONS } });
  const debouncedEmailSearch = useDebounce(emailsData.options.search, 300);

  const emailsTableHeader = [
    "Email address",
    "Added by",
    "Date added",
    "Actions",
  ];
  const emailsArray = emailsData.emails.length
    ? emailsData.emails.map((e) => [
        e.email,
        e.addedBy,
        getDateTime(e.dateAdded),
        <Bin deleteFunction={() => openRemDialog(e.email)} />,
      ])
    : null;

  const fetchData = async () => {
    try {
      const emailsDataRes = (
        await $api.get("users/whitelist", {
          params: {
            search: emailsData.options.search,
            page: emailsData.options.pageNumber,
          },
        })
      ).data;

      setEmailsData({
        emails: emailsDataRes.emails,
        options: {
          ...emailsData.options,
          pagesTotal: emailsDataRes.options.pagesTotal,
        },
      });
    } catch (e) {
      console.log(e);
    }
  };

  useEffect(() => {
    fetchData();
  }, [debouncedEmailSearch, emailsData.options.pageNumber]);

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
      await fetchData();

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
      await fetchData();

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
        searchValue={emailsData.options.search}
        setSearchValue={(val: string) =>
          setEmailsData({
            ...emailsData,
            options: { ...emailsData.options, search: val },
          })
        }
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
          pages={emailsData.options.pagesTotal}
          keyIndex={0}
          page={emailsData.options.pageNumber}
          setPage={(v) =>
            setEmailsData({
              ...emailsData,
              options: { ...emailsData.options, pageNumber: v },
            })
          }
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
