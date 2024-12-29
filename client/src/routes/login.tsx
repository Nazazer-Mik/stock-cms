import { createFileRoute, Link, NotFoundError } from "@tanstack/react-router";
import { MdEmail } from "react-icons/md";
import { FaLock } from "react-icons/fa";
import "../styles/login.scss";
import { SyntheticEvent, useRef, useState } from "react";
import axios, { AxiosError } from "axios";
import { ENDPOINT_ADDRESS } from "../utils";

export const Route = createFileRoute("/login")({
  component: RouteComponent,
});

function RouteComponent() {
  const [credentials, setCredentials] = useState({
    email: "",
    password: "",
  });
  const errorElem = useRef<HTMLParagraphElement>(null);

  const showError = (text: string) => {
    if (errorElem.current) {
      errorElem.current.innerText = text;
    }
  };

  const authorize = async (e: SyntheticEvent) => {
    e.preventDefault();
    console.log(credentials);

    try {
      const res = await axios.post(
        (ENDPOINT_ADDRESS as string) + "/authorization/manual",
        {
          ...credentials,
        }
      );
      console.log(res);

      showError("");
    } catch (e) {
      const error = e as AxiosError;
      let description = "Error! ";

      if (error.status === 404) {
        description += "Server unreachable!";
      }

      showError(description);
    }
  };

  return (
    <div className="login-container">
      <div className="image-side">
        <div className="image-block" />
      </div>
      <div className="login-side">
        <h2>Welcome back to Stock-ERP!</h2>
        <form onSubmit={authorize}>
          <label htmlFor="email">Email Address:</label>
          <MdEmail />
          <input
            type="email"
            id="email"
            value={credentials.email}
            onChange={(e) =>
              setCredentials({ ...credentials, email: e.currentTarget.value })
            }
          />
          <br />
          <label htmlFor="password">Password:</label>
          <FaLock />
          <input
            type="password"
            id="password"
            value={credentials.password}
            onChange={(e) =>
              setCredentials({
                ...credentials,
                password: e.currentTarget.value,
              })
            }
          />
          <p className="error-field" ref={errorElem}></p>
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
