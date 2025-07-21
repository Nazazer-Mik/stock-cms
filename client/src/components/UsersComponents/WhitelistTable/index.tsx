import { useEffect, useState } from "react";
import PaginatedTable from "../../PaginatedTable";
import { StyledButton } from "../../StyledButton";
import UsersBodySection from "../UserBodySection";
import {
  DEFAULT_TABLE_OPTIONS,
  getDateTime,
  ITableOptions,
} from "../../../utils";
import { StyledTooltip } from "../../StyledTooltip";
import $api from "../../../http/axios-client";
import { useDebounce } from "@uidotdev/usehooks";
import EmailIcon from "@mui/icons-material/Email";
import AddIcon from "@mui/icons-material/Add";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import StyledDialog from "../../StyledDialog";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import DialogContentText from "@mui/material/DialogContentText";
import TextField from "@mui/material/TextField";

interface IEmail {
  email: string;
  addedBy: string;
  dateAdded: string;
}

export default function WhitelistTable() {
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
        <div className="bin">
          <StyledTooltip title="Delete" placement="right">
            <DeleteForeverIcon />
          </StyledTooltip>
        </div>,
      ])
    : null;

  useEffect(() => {
    try {
      (async () => {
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
      })();
    } catch (e) {
      console.log(e);
    }
  }, [debouncedEmailSearch, emailsData.options.pageNumber]);

  // Dialog setup
  const [dialogOpen, setDialogOpen] = useState(false);

  const addEmail = async () => {
    try {
      //
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <>
      <UsersBodySection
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
        />
      </UsersBodySection>
      <StyledDialog
        title="Add email address to whitelist"
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
      >
        <DialogContent sx={{ paddingBottom: 0 }}>
          <DialogContentText>
            Please enter the email address you would like to add here:
          </DialogContentText>
          <form>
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
            <DialogActions>
              <StyledButton
                onClick={() => setDialogOpen(false)}
                variant="outlined"
              >
                Cancel
              </StyledButton>
              <StyledButton onClick={addEmail} variant="outlined">
                Submit
              </StyledButton>
            </DialogActions>
          </form>
        </DialogContent>
      </StyledDialog>
    </>
  );
}
