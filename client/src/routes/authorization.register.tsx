import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { FaLock } from "react-icons/fa";
import { LuLetterText } from "react-icons/lu";
import { MdEmail } from "react-icons/md";

export const Route = createFileRoute("/authorization/register")({
  component: RouteComponent,
});

function RouteComponent() {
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

  return (
    <>
      <form>
        <label htmlFor="name">Full name:</label>
        <LuLetterText />
        <input
          type="text"
          id="name"
          value={credentials.name}
          onChange={(e) =>
            setCredentials({ ...credentials, name: e.currentTarget.value })
          }
          required
        />
        <br />
        <label htmlFor="email">Email Address:</label>
        <MdEmail />
        <input
          type="email"
          id="email"
          value={credentials.email}
          onChange={(e) =>
            setCredentials({ ...credentials, email: e.currentTarget.value })
          }
          required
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
          required
        />
        <p className="error-field" ref={errorElem}></p>
        <button type="submit">Sign up</button>
        <hr />
        <p className="other-auth">
          Already have an account with us?{" "}
          <Link to="/authorization/login"> Sign in here.</Link>
        </p>
      </form>
    </>
  );
}
