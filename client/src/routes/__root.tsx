import { Link, Outlet, createRootRoute } from "@tanstack/react-router";
import Header from "../components/Header";
import ModalWindow from "../components/ModalWindow";

export const Route = createRootRoute({
  component: RootComponent,
});

function RootComponent() {
  return (
    <>
      <Header />
      <Outlet />
      <ModalWindow
        title="Are you idiot?"
        text="Please confirm how idiot are you from 1 to 10."
      />
      {/* <TanStackRouterDevtools position="bottom-right" /> */}
    </>
  );
}
