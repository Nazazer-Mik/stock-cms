import { createFileRoute, Link } from "@tanstack/react-router";
import "../styles/index.scss";
import { useState } from "react";
import $api from "../http/axios-client";
import ElementsContainer from "../components/ElementsContainer";
import LowItem from "../components/IndexComponents/LowItem";
import QuantityPlate from "../components/IndexComponents/QuantityPlate";
import HistoryOutlinedIcon from "@mui/icons-material/HistoryOutlined";

import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import TaskAltIcon from "@mui/icons-material/TaskAlt";
import CancelOutlinedIcon from "@mui/icons-material/CancelOutlined";
import CategoryOutlinedIcon from "@mui/icons-material/CategoryOutlined";
import BodySection from "../components/BodySection";
import PaginatedTable from "../components/PaginatedTable";
import { StyledButton } from "../components/StyledButton";
import AddIcon from "@mui/icons-material/Add";
import RocketLaunchOutlinedIcon from "@mui/icons-material/RocketLaunchOutlined";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";

async function fetchRecords() {
  const allRecords = (await $api.get("records")).data.records;
  const lastRecord = (await $api.get(`records/${allRecords[0]._id}`)).data;

  console.log(lastRecord);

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
  { name: "Clickers", current: 2, minimum: 3 },
  { name: "Surface Chargers", current: 0, minimum: 10 },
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

  // Quantity plates
  const qPlates = [
    { title: "Total Items", icon: <CategoryOutlinedIcon />, color: "#0CBAD5" },
    { title: "Out of Stock", icon: <CancelOutlinedIcon />, color: "#c64d4b" },
    { title: "Low Stock", icon: <WarningAmberIcon />, color: "#c86900" },
    { title: "Well Stocked", icon: <TaskAltIcon />, color: "#7ebf00" },
  ];

  // Table setup
  const headers = ["Completed by Agent", "Date", "Missing items"];

  return (
    <div className="homepage-container">
      <div className="title-container">
        <div className="title">
          <div>
            <RocketLaunchOutlinedIcon />
          </div>
          <h1>Dashboard</h1>
        </div>
        <Link to="/records/new">
          <StyledButton variant="contained" startIcon={<AddIcon />}>
            New Stock Take
          </StyledButton>
        </Link>
      </div>
      <div className="quantity-plates-container">
        {qPlates.map((p) => (
          <QuantityPlate
            key={p.title}
            title={p.title}
            icon={p.icon}
            quantity={5}
            color={p.color}
          />
        ))}
      </div>
      <ElementsContainer>
        <p className="low-items-title">Stock Replenishment List</p>
        <div className="low-items-container">
          {items.map((i) => (
            <LowItem
              key={i.name}
              name={i.name}
              current={i.current}
              minimum={i.minimum}
              maxDigits={maxDigits}
            />
          ))}
        </div>
      </ElementsContainer>
      <BodySection
        title="Stock Take History"
        description="History of completed inventory checks"
        icon={<HistoryOutlinedIcon />}
      >
        <PaginatedTable
          headers={headers}
          data={[
            [
              <div style={{ display: "flex", alignItems: "center" }}>
                <AccountCircleIcon
                  style={{ width: "35px", height: "35px", marginRight: "15px" }}
                />
                <div>Anonymous Bobr</div>
              </div>,
              "19.05.2025",
              "3",
            ],
          ]}
          keyIndex={0}
          page={1}
          pages={1}
          setPage={() => {}}
        />
      </BodySection>
    </div>
  );
}
