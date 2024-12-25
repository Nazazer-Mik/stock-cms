import { createFileRoute, Link } from "@tanstack/react-router";
import { MdEmail } from "react-icons/md";
import { FaLock } from "react-icons/fa";
import "../styles/login.scss";

export const Route = createFileRoute("/login")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="login-container">
      <div className="image-side">
        <div className="image-block" />
      </div>
      <div className="login-side">
        <h2>Welcome back to Stock-ERP!</h2>
        <form>
          <label htmlFor="email">Email Address:</label>
          <MdEmail />
          <input type="email" id="email" />
          <br />
          <label htmlFor="password">Password:</label>
          <FaLock />
          <input type="password" id="password" />
          <br />
          <button type="submit">Log in</button>
          <hr />
        </form>

        <Link to="/">
          Sign in with Microsoft 365 <img src="windows-icon.png" />
        </Link>
      </div>
    </div>
  );
}
