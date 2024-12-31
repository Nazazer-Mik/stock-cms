import { Link, Outlet, createRootRoute } from "@tanstack/react-router";
import Header from "../components/Header";
import ModalWindow from "../components/ModalWindow";
import { ModalWindowProvider } from "../components/ModalWindow/windowContext";

export const Route = createRootRoute({
  component: RootComponent,
});

function RootComponent() {
  return (
    <ModalWindowProvider>
      <Header />
      <Outlet />
      <ModalWindow />
      {/* <TanStackRouterDevtools position="bottom-right" /> */}
    </ModalWindowProvider>
  );
}
