import { createFileRoute } from "@tanstack/react-router";
import "../styles/users.scss";
import UsersTable from "../components/UsersComponents/UsersTable";
import WhitelistTable from "../components/UsersComponents/WhitelistTable";

export const Route = createFileRoute("/users")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="users-page-container">
      <UsersTable />
      <WhitelistTable />
    </div>
  );
}
