import { Link } from "@tanstack/react-router";
import "./styles.scss";

export default function Header() {
    return <header>
        <img src="./icon.png" />
        <Link to="/">Stock By Dates</Link>
        <Link to="/orders">Orders</Link>
    </header>
}