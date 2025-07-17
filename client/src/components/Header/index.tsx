import { Link, useNavigate } from "@tanstack/react-router";
import { FaUserCircle } from "react-icons/fa";
import "./styles.scss";
import useAuthStore from "../../stores/auth-store";
import { useState } from "react";
import ExitToAppIcon from "@mui/icons-material/ExitToApp";

export default function Header() {
  const user = useAuthStore((state) => state.user);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const navigate = useNavigate({ from: "/authentication/login" });
  const logoutAuth = useAuthStore((state) => state.logout);

  const logout = async () => {
    await logoutAuth();
    await navigate({ to: "/authentication/login" });
  };

  return (
    <header>
      <img src="/icon.png" />
      <Link to="/">Stock History</Link>
      <Link to="/items">Stock Items</Link>
      <Link to="/users">Users</Link>
      <div
        className="user-info"
        onClick={() => setMenuOpen(true)}
        onMouseLeave={() => setMenuOpen(false)}
      >
        <div className="profile-line">
          <p>{user?.name}</p>
          <FaUserCircle />
        </div>
        <div className="popover-container">
          <div className={`popover ${menuOpen ? "" : "hidden"}`}>
            <div onClick={logout}>
              <ExitToAppIcon />
              <p>Logout</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
