import { createFileRoute } from "@tanstack/react-router";
import "../styles/items.scss";

export const Route = createFileRoute("/items")({
  component: RouteComponent,
});

function RouteComponent() {
  return <div className="items-page-container">Hello "/items"!</div>;
}
