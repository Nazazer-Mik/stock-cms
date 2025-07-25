import { createFileRoute } from "@tanstack/react-router";
import "../styles/index.scss";
import { useState } from "react";
import $api from "../http/axios-client";
import ElementsContainer from "../components/ElementsContainer";
import LowItem from "../components/IndexComponents/LowItem";

async function fetchRecords() {
  return "";
}

export const Route = createFileRoute("/")({
  loader: fetchRecords,
  gcTime: 0,
  component: HomeComponent,
});

const items = [
  { name: "AAA Batteries", current: 3, minimum: 10 },
  { name: "HDMI Cable", current: 0, minimum: 5 },
  { name: "HDMI - Mini DP", current: 3, minimum: 8 },
  { name: "Clickers", current: 3, minimum: 3 },
  { name: "Surface Chargers", current: 3, minimum: 10 },
  { name: "AAAA Batteries", current: 3, minimum: 20 },
];

function getMaxDigits(arr: any[], key: string) {
  let max = 0;
  arr.forEach((i) => {
    const strLength = i[key].toString().length;
    if (strLength > max) {
      max = strLength;
    }
  });

  return max;
}

function HomeComponent() {
  // const [allRecords, lastFullRecord] = Route.useLoaderData() as [
  //   StockMinRecord[],
  //   StockMinRecord,
  // ];

  const maxDigits = getMaxDigits(items, "minimum") * 2 + 1; // curr + / + min

  return (
    <div className="homepage-container">
      <ElementsContainer>
        <p>Stock Replenishment List</p>
        <div className="low-items-container">
          {items.map((i) => (
            <LowItem
              name={i.name}
              current={i.current}
              minimum={i.minimum}
              maxDigits={maxDigits}
            />
          ))}
        </div>
      </ElementsContainer>
    </div>
  );
}
