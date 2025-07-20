import { createFileRoute } from "@tanstack/react-router";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import "../styles/users.scss";
import PaginatedTable from "../components/PaginatedTable";
import UsersBodySection from "../components/UsersComponents/UserBodySection";
import EmailIcon from "@mui/icons-material/Email";
import { IUser } from "../models/IUser";
import { useEffect, useState } from "react";
import $api from "../http/axios-client";
import { getDateTime, ITableOptions } from "../utils";
import { useDebounce } from "@uidotdev/usehooks";

export const Route = createFileRoute("/users")({
  component: RouteComponent,
});

interface ITableUser extends IUser {
  activated: boolean;
}

interface IEmail {
  email: string;
}

function RouteComponent() {
  // Users table data
  const [usersData, setUsersData] = useState<{
    users: ITableUser[];
    options: ITableOptions;
  }>({
    users: [],
    options: {
      pagesTotal: 1,
      pageNumber: 1,
      search: "",
    },
  });
  const debouncedSearch = useDebounce(usersData.options.search, 300);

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
  const [email, setEmail] = useState<IEmail[]>([]);

  useEffect(() => {
    (async () => {
      try {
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
        // const emails = (await $api.get("users")).data;
      } catch (e) {
        console.log(e);
      }
    })();
  }, [debouncedSearch, usersData.options.pageNumber]);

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
      {/* <UsersBodySection
        title="Email Whitelist"
        description="Manage email addresses allowed for registration"
        icon={<EmailIcon />}
        searchPlaceholder="Search emails..."
      >
        <PaginatedTable />
      </UsersBodySection> */}
    </div>
  );
}
