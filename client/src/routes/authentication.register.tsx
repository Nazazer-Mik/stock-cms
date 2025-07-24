import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import axios, { AxiosError, AxiosResponse } from "axios";
import { RefObject, SyntheticEvent, useRef, useState } from "react";
import { FaLock } from "react-icons/fa";
import { LuLetterText } from "react-icons/lu";
import { MdEmail } from "react-icons/md";
import { useForm } from "react-hook-form";
import CredentialsValidator, {
  TRegisterInputs,
} from "../services/cred-val-service";
import { ValidationError } from "yup";
import { lockComponent } from "../utils";
import { usePopup } from "../components/PopupWindow";

export const Route = createFileRoute("/authentication/register")({
  component: RouteComponent,
});

function RouteComponent() {
  const navigate = useNavigate({ from: "/authentication/register" });
  const { register, handleSubmit } = useForm<TRegisterInputs>();
  const showPopup = usePopup();

  const form = useRef<HTMLFormElement>(null);
  const errorElem = useRef<HTMLParagraphElement>(null);

  const showError = (text: string) => {
    if (errorElem.current) {
      errorElem.current.innerText = text;
    }
  };

  const onSubmit = async (data: TRegisterInputs) => {
    const trimmedData = {
      ...data,
      email: data.email.trim().toLowerCase(),
      name: data.name.trim(),
    };

    try {
      CredentialsValidator.validateRegister(trimmedData);
      showError("");
    } catch (e) {
      if (e instanceof ValidationError) {
        lockComponent(form).then(() => showError(e.message));
      }
      return;
    }

    try {
      const res = await axios.post(
        (import.meta.env.VITE_ENDPOINT_ADDRESS as string) +
          "authentication/register",
        {
          ...trimmedData,
        }
      );

      showError("");
      showPopup("Registration completed successfully!", "SUCCESS");

      lockComponent(form).then(() => {
        navigate({ to: "/authentication/login" });
      });
    } catch (e) {
      const error = e as AxiosError;
      let description = "Error! ";

      switch (error.status) {
        case 404:
          description += "Server unreachable!";
          break;
        case 400:
          description += (error.response as any).data.fieldInfo;
          break;
        default:
          description += error.message + ".";
      }

      lockComponent(form).then(() => showError(description));
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} ref={form}>
        <label htmlFor="name">Full name:</label>
        <LuLetterText />
        <input type="text" id="name" {...register("name")} />
        <br />
        <label htmlFor="email">Email Address:</label>
        <MdEmail />
        <input type="text" id="text" {...register("email")} />
        <br />
        <label htmlFor="password">Password:</label>
        <FaLock />
        <input type="password" id="password" {...register("password")} />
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
