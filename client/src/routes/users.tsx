import { createFileRoute } from "@tanstack/react-router";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import "../styles/users.scss";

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
            <div className="sub-title">Manage user accounts and details</div>
          </div>
          <div className="buttons">Button?</div>
        </div>
      </div>
    </div>
  );
}
