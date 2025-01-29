import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import axios, { AxiosError, AxiosResponse } from "axios";
import { SyntheticEvent, useRef, useState } from "react";
import { FaLock } from "react-icons/fa";
import { LuLetterText } from "react-icons/lu";
import { MdEmail } from "react-icons/md";
import { ENDPOINT_ADDRESS } from "../utils";
import { checkEmail, checkFullName, checkPassword } from "../authUtils";

export const Route = createFileRoute("/authentication/register")({
  component: RouteComponent,
});

function RouteComponent() {
  const navigate = useNavigate({ from: "/authentication/register" });
  const [credentials, setCredentials] = useState({
    name: "",
    email: "",
    password: "",
  });
  const errorElem = useRef<HTMLParagraphElement>(null);

  const showError = (text: string) => {
    if (errorElem.current) {
      errorElem.current.innerText = text;
    }
  };

  const register = async (e: SyntheticEvent) => {
    e.preventDefault();

    try {
      checkFullName(credentials.name);
      checkEmail(credentials.email);
      checkPassword(credentials.password);
    } catch (e) {
      const msg = (e as Error).message;
      showError(msg);
      return;
    }

    try {
      const res = await axios.post(
        (ENDPOINT_ADDRESS as string) + "/authentication/register",
        {
          ...credentials,
        }
      );

      console.log(res);

      showError("");
      navigate({ to: "/" });
    } catch (e) {
      const error = e as AxiosError;
      let description = "Error! ";

      switch (error.status) {
        case 404:
          description += "Server unreachable!";
          break;
        case 409:
          description = (error.response as AxiosResponse).data;
          break;
        default:
          description += error.message;
      }

      showError(description);
    }
  };

  return (
    <>
      <form onSubmit={register}>
        <label htmlFor="name">Full name:</label>
        <LuLetterText />
        <input
          type="text"
          id="name"
          value={credentials.name}
          onChange={(e) =>
            setCredentials({ ...credentials, name: e.currentTarget.value })
          }
        />
        <br />
        <label htmlFor="email">Email Address:</label>
        <MdEmail />
        <input
          type="text"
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
            setCredentials({ ...credentials, password: e.currentTarget.value })
          }
        />
        <p className="error-field" ref={errorElem}></p>
        <button type="submit">Sign up</button>
        <hr />
        <p className="other-auth">
          Already have an account with us?{" "}
          <Link to="/authentication/login"> Sign in here.</Link>
        </p>
      </form>
    </>
  );
}
