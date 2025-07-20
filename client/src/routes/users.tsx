import { createFileRoute } from "@tanstack/react-router";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import "../styles/users.scss";
import PaginatedTable from "../components/PaginatedTable";
import UsersBodySection from "../components/UsersComponents/UserBodySection";
import EmailIcon from "@mui/icons-material/Email";
import { IUser } from "../models/IUser";
import { useEffect, useState } from "react";
import $api from "../http/axios-client";
import { getDateTime } from "../utils";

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
  const [users, setUsers] = useState<ITableUser[]>([]);
  const usersTableHeader = [
    "Full name",
    "Email address",
    "Account enabled",
    "Date joined",
  ];
  const usersArray = users.map((u) => [
    u.name,
    u.email,
    u.activated ? (
      <p className="info-circle green">
        <div>Yes</div>
      </p>
    ) : (
      <p className="info-circle red">
        <div>No</div>
      </p>
    ),
    getDateTime(u.joined),
  ]);

  // Whitelist email table data
  const [email, setEmail] = useState<IEmail[]>([]);

  useEffect(() => {
    (async () => {
      try {
        const users = (await $api.get("users")).data;

        setUsers(users);
        // const emails = (await $api.get("users")).data;
      } catch (e) {
        console.log(e);
      }
    })();
  }, []);

  return (
    <div className="users-page-container">
      <UsersBodySection
        title="User Management"
        description="Control and update user account information"
        icon={<PeopleAltIcon />}
        searchPlaceholder="Search users..."
      >
        <PaginatedTable headers={usersTableHeader} data={usersArray} />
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
