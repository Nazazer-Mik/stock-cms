import { createFileRoute } from "@tanstack/react-router";
import "../styles/login.scss";

export const Route = createFileRoute("/login")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="login-container">
      <div></div>
    </div>
  );
}
