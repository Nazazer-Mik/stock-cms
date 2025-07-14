import { Outlet, createRootRoute, useLocation } from "@tanstack/react-router";
import Header from "../components/Header";
import ModalWindow from "../components/ModalWindow";
import { ModalWindowProvider } from "../components/ModalWindow/windowContext";
import PopupWindow from "../components/PopupWindow";
import { PopupWindowProvider } from "../components/PopupWindow/popupContext";

export const Route = createRootRoute({
  component: RootComponent,
});

function RootComponent() {
  const location = useLocation();
  const headerExceptions = ["/authentication/login", "authentication/register"];

  return (
    <ModalWindowProvider>
      <PopupWindowProvider>
        {!headerExceptions.includes(location.href) && <Header />}
        <Outlet />
        <ModalWindow />
        <PopupWindow />
        {/* <TanStackRouterDevtools position="bottom-right" /> */}
      </PopupWindowProvider>
    </ModalWindowProvider>
  );
}
