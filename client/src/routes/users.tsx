import { createFileRoute } from "@tanstack/react-router";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import "../styles/users.scss";
import PaginatedTable from "../components/PaginatedTable";
import UsersBodySection from "../components/UsersComponents/UserBodySection";
import EmailIcon from "@mui/icons-material/Email";

export const Route = createFileRoute("/users")({
  component: RouteComponent,
});

function RouteComponent() {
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
