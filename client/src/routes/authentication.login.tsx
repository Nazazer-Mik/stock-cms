import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { SyntheticEvent, useRef, useState } from "react";
import { ENDPOINT_ADDRESS } from "../utils";
import axios, { AxiosError } from "axios";
import { MdEmail } from "react-icons/md";
import { FaLock } from "react-icons/fa";
import { checkEmail, checkPassword } from "../authUtils";

export const Route = createFileRoute("/authentication/login")({
  component: RouteComponent,
});

function RouteComponent() {
  const navigate = useNavigate({ from: "/authentication/login" });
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
    const errorMsg = "Invalid credentials, please check.";

    try {
      checkEmail(credentials.email);
      checkPassword(credentials.password);
    } catch (e) {
      showError(errorMsg);
      return;
    }

    try {
      const res = await axios.post(
        (ENDPOINT_ADDRESS as string) + "/authentication/login",
        {
          ...credentials,
        }
      );

      showError("");
      navigate({ to: "/" });
    } catch (e) {
      const error = e as AxiosError;
      let description = "Error! ";

      if (error.status === 404) {
        description += "Server unreachable!";
      } else if (error.status === 403) {
        description = errorMsg;
      } else {
        description += error.message;
      }

      showError(description);
    }
  };

  return (
    <>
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
        <p className="other-auth">
          Don't have an account yet?{" "}
          <Link to="/authentication/register"> Sign up here.</Link>
        </p>
      </form>
    </>
  );
}
