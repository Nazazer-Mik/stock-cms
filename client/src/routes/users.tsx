import { createFileRoute } from "@tanstack/react-router";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import "../styles/users.scss";
import PaginatedTable from "../components/PaginatedTable";
import UsersBodySection from "../components/UsersComponents/UserBodySection";
import EmailIcon from "@mui/icons-material/Email";
import { IUser } from "../models/IUser";
import { useEffect, useState } from "react";
import $api from "../http/axios-client";
import { DEFAULT_TABLE_OPTIONS, getDateTime, ITableOptions } from "../utils";
import { useDebounce } from "@uidotdev/usehooks";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import { StyledTooltip } from "../components/StyledTooltip";
import AddIcon from "@mui/icons-material/Add";
import { StyledButton } from "../components/StyledButton";

export const Route = createFileRoute("/users")({
  component: RouteComponent,
});

interface ITableUser extends IUser {
  activated: boolean;
}

interface IEmail {
  email: string;
  addedBy: string;
  dateAdded: string;
}

function RouteComponent() {
  // Users table data
  const [usersData, setUsersData] = useState<{
    users: ITableUser[];
    options: ITableOptions;
  }>({
    users: [],
    options: { ...DEFAULT_TABLE_OPTIONS },
  });
  const debouncedUserSearch = useDebounce(usersData.options.search, 300);

  const usersTableHeader = [
    "Full name",
    "Email address",
    "Account enabled",
    "Date joined",
  ];
  const usersArray = usersData.users.length
    ? usersData.users.map((u) => [
        u.name,
        u.email,
        u.activated ? (
          <div className="info-circle green">
            <p>Yes</p>
          </div>
        ) : (
          <div className="info-circle red">
            <p>No</p>
          </div>
        ),
        getDateTime(u.joined),
      ])
    : null;

  // Whitelist email table data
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
        const usersDataRes = (
          await $api.get("users", {
            params: {
              search: usersData.options.search,
              page: usersData.options.pageNumber,
            },
          })
        ).data;

        setUsersData({
          users: usersDataRes.users,
          options: {
            ...usersData.options,
            pagesTotal: usersDataRes.options.pagesTotal,
          },
        });
      })();
    } catch (e) {
      console.log(e);
    }
  }, [debouncedUserSearch, usersData.options.pageNumber]);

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

  return (
    <div className="users-page-container">
      <UsersBodySection
        title="User Management"
        description="Control and update user account information"
        icon={<PeopleAltIcon />}
        searchPlaceholder="Search users..."
        searchValue={usersData.options.search}
        setSearchValue={(val: string) =>
          setUsersData({
            ...usersData,
            options: { ...usersData.options, search: val },
          })
        }
      >
        <PaginatedTable
          headers={usersTableHeader}
          data={usersArray}
          pages={usersData.options.pagesTotal}
          keyIndex={1}
        />
      </UsersBodySection>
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
          <StyledButton variant="contained" startIcon={<AddIcon />}>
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
    </div>
  );
}
