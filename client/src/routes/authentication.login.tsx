import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useRef } from "react";
import { MdEmail } from "react-icons/md";
import { FaLock } from "react-icons/fa";
import { SubmitHandler, useForm } from "react-hook-form";
import CredentialsValidator, {
  TLoginInputs,
} from "../services/cred-val-service";
import { lockComponent } from "../utils";
import axios, { AxiosError } from "axios";
import useAuthStore from "../stores/auth-store";

export const Route = createFileRoute("/authentication/login")({
  component: RouteComponent,
});

function RouteComponent() {
  const navigate = useNavigate({ from: "/authentication/login" });
  const { register, handleSubmit } = useForm<TLoginInputs>();
  const login = useAuthStore((state) => state.login);

  const form = useRef<HTMLFormElement>(null);
  const errorElem = useRef<HTMLParagraphElement>(null);

  const showError = (text: string) => {
    if (errorElem.current) {
      errorElem.current.innerText = text;
    }
  };

  const onSubmit: SubmitHandler<TLoginInputs> = async (data) => {
    const trimmedData = { ...data, email: data.email.trim().toLowerCase() };

    // Validating credentials syntax
    try {
      CredentialsValidator.validateLogin(trimmedData);
      showError("");
    } catch (e) {
      lockComponent(form).then(() =>
        showError("Incorrect email or password. Please try again.")
      );
      return;
    }

    try {
      await login(trimmedData);

      showError("");

      lockComponent(form).then(() => {
        navigate({ to: "/" });
      });
    } catch (e) {
      const error = e as AxiosError;
      let description = "Error! ";

      if (error.status === 404) {
        description += "Server unreachable!";
      } else if (error.status === 403) {
        description += (error.response as any).data.message;
      } else if (error.status === 400) {
        description += (error.response as any).data.fieldInfo;
      } else {
        description += error.message + ".";
      }

      lockComponent(form).then(() => {
        showError(description);
      });
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} ref={form}>
        <label htmlFor="email">Email Address:</label>
        <MdEmail />
        <input type="text" id="email" {...register("email")} />
        <br />
        <label htmlFor="password">Password:</label>
        <FaLock />
        <input type="password" id="password" {...register("password")} />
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
