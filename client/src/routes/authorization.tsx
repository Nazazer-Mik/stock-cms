import { createFileRoute, Link, Outlet } from "@tanstack/react-router";
import "../styles/auth.scss";

export const Route = createFileRoute("/authorization")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="auth-container">
      <div className="image-side">
        <div className="image-block" />
      </div>

      <div className="auth-side">
        <h2>Welcome back to Stock-ERP!</h2>
        <Outlet />
        <hr />
        <Link to="/">
          Sign in with Microsoft 365 <img src="/windows-icon.png" />
        </Link>
      </div>
    </div>
  );
}
