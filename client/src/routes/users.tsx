import { createFileRoute } from "@tanstack/react-router";
import "../styles/users.scss";
import UsersTable from "../components/UsersComponents/UsersTable";
import WhitelistTable from "../components/UsersComponents/WhitelistTable";
import { useUsersStore } from "../store/users-store";
import { useEffect } from "react";
import { useDebounce } from "@uidotdev/usehooks";

export const Route = createFileRoute("/users")({
  component: RouteComponent,
});

function RouteComponent() {
  const { usersOptions, emailsOptions } = useUsersStore();
  const userDebSearch = useDebounce(usersOptions.search, 300);
  const emailDebSearch = useDebounce(emailsOptions.search, 300);

  const { fetchData } = useUsersStore();

  useEffect(() => {
    fetchData();
  }, [
    usersOptions.pageNumber,
    emailsOptions.pageNumber,
    userDebSearch,
    emailDebSearch,
  ]);

  return (
    <div className="users-page-container">
      <UsersTable />
      <WhitelistTable />
    </div>
  );
}
