import {
  createFileRoute,
  Link,
  Outlet,
  useLocation,
} from "@tanstack/react-router";
import "../styles/auth.scss";

export const Route = createFileRoute("/authentication")({
  component: RouteComponent,
});

function RouteComponent() {
  const location = useLocation().href;
  const title =
    location === "/authentication/login"
      ? "Welcome back to Stock-ERP!"
      : "Get started with Stock-ERP!";
  return (
    <div className="auth-container">
      <div className="image-side">
        <div className="image-block" />
      </div>

      <div className="auth-side">
        <h2>{title}</h2>
        <Outlet />
        <hr />
        <Link to="/">
          Sign in with Microsoft 365 <img src="/windows-icon.png" />
        </Link>
      </div>
    </div>
  );
}
