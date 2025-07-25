import { createFileRoute } from "@tanstack/react-router";
import "../styles/index.scss";
import { useState } from "react";
import $api from "../http/axios-client";

async function fetchRecords() {
  return "";
}

export const Route = createFileRoute("/")({
  loader: fetchRecords,
  gcTime: 0,
  component: HomeComponent,
});

function HomeComponent() {
  // const [allRecords, lastFullRecord] = Route.useLoaderData() as [
  //   StockMinRecord[],
  //   StockMinRecord,
  // ];

  return <div className="homepage-container">{}</div>;
}
