import { createFileRoute } from "@tanstack/react-router";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import "../styles/users.scss";
import TextField from "@mui/material/TextField";
import SearchIcon from "@mui/icons-material/Search";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import LightSearch from "../components/LightSearch";

export const Route = createFileRoute("/users")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="users-page-container">
      <div className="section-container">
        <div className="section-header">
          <div className="description">
            <div className="title">
              <PeopleAltIcon />
              <p>User Management</p>
            </div>
            <div className="sub-title">
              Control and update user account information
            </div>
          </div>
          <div className="search">
            <SearchIcon />
            <LightSearch placeholder={"Search users..."} />
          </div>
        </div>
      </div>
    </div>
  );
}
