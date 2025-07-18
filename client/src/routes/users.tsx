import { createFileRoute } from "@tanstack/react-router";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import "../styles/users.scss";
import PaginatedTable from "../components/PaginatedTable";
import UsersBodySection from "../components/UsersComponents/UserBodySection";
import EmailIcon from "@mui/icons-material/Email";
import { IUser } from "../models/IUser";
import { useEffect, useState } from "react";
import $api from "../http/axios-client";

export const Route = createFileRoute("/users")({
  component: RouteComponent,
});

interface ITableUser extends IUser {
  active: boolean;
}

interface IEmail {
  email: string;
}

function RouteComponent() {
  const [users, setUsers] = useState<ITableUser[]>([]);
  const [email, setEmail] = useState<IEmail[]>([]);

  useEffect(() => {
    (async () => {
      try {
        const users = (await $api.get("users")).data;
        // const emails = (await $api.get("users")).data;

        console.log(users);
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
        <PaginatedTable />
      </UsersBodySection>
      <UsersBodySection
        title="Email Whitelist"
        description="Manage email addresses allowed for registration"
        icon={<EmailIcon />}
        searchPlaceholder="Search emails..."
      >
        <PaginatedTable />
      </UsersBodySection>
    </div>
  );
}
