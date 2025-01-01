import { Link } from "@tanstack/react-router";
import { FaUserCircle } from "react-icons/fa";
import "./styles.scss";

export default function Header() {
  return (
    <header>
      <img src="/icon.png" />
      <Link to="/">Stock By Dates</Link>
      <Link to="/items">Stock Items</Link>
      <Link to="/orders">Orders</Link>
      <div className="user-info">
        <Link to="/authentication/login">
          <FaUserCircle />
        </Link>
      </div>
    </header>
  );
}
