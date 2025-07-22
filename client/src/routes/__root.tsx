import {
  Outlet,
  createRootRoute,
  useLocation,
  useNavigate,
} from "@tanstack/react-router";
import Header from "../components/Header";
import ModalWindow from "../components/ModalWindow";
import { ModalWindowProvider } from "../components/ModalWindow/windowContext";
import PopupWindow from "../components/PopupWindow";
import { PopupWindowProvider } from "../components/PopupWindow/popupContext";
import { useEffect } from "react";
import useAuthStore from "../stores/auth-store";

export const Route = createRootRoute({
  component: RootComponent,
});

function RootComponent() {
  const location = useLocation().href;
  const headerExceptions = ["/authentication/login", "authentication/register"];
  const navigate = useNavigate({ from: location });
  const checkAuth = useAuthStore((state) => state.checkAuth);

  useEffect(() => {
    (async () => {
      let authed = false;
      const accessToken = localStorage.getItem("accessToken");

      if (accessToken) {
        authed = await checkAuth();
      }

      if (
        !authed &&
        location !== "/authentication/login" &&
        location !== "/authentication/register"
      ) {
        await navigate({ to: "/authentication/login" });
      }
    })();
  }, []);

  return (
    <ModalWindowProvider>
      <PopupWindowProvider>
        {!headerExceptions.includes(location) && <Header />}
        <div className="page-container">
          <Outlet />
        </div>
        <ModalWindow />
        <PopupWindow />
        {/* <TanStackRouterDevtools position="bottom-right" /> */}
      </PopupWindowProvider>
    </ModalWindowProvider>
  );
}
