import { createFileRoute } from "@tanstack/react-router";
import { useParams } from "@tanstack/react-router";

export const Route = createFileRoute("/index/$stockTakeId")({
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello "/index/$stockTakeId"!</div>;
}
