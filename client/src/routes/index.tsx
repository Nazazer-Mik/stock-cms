import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import "../styles/index.scss";
import { useEffect, useState } from "react";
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
import { IRecord } from "../models/IRecord";
import { getDateTime, ITableOptions } from "../utils";
import EmptyPlaceholder from "../components/EmptyPlaceholder";
import { StyledTooltip } from "../components/StyledTooltip";
import { FcDeleteDatabase } from "react-icons/fc";

export const Route = createFileRoute("/")({
  gcTime: 0,
  component: HomeComponent,
});

function getQuantities(rec: IRecord | undefined) {
  const total = rec?.items?.length || 0;

  let out = 0,
    low = 0,
    good = 0;

  rec?.items?.filter((i) => {
    if (i.current == 0) {
      out += 1;
    } else if (i.current! < i.minimum) {
      low += 1;
    } else {
      good += 1;
    }
  });

  return { total, out, low, good };
}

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
  const navigate = useNavigate({ from: "/" });
  const [allRecords, setAllRecords] = useState<IRecord[]>([]);
  const [options, setOptions] = useState<ITableOptions>({
    pageNumber: 1,
    pagesTotal: 1,
    search: "",
  });
  const [itemsTotal, setItemsTotal] = useState<number>(0);

  const [lastRecord, setLastRecord] = useState<IRecord>();

  const fetchRecords = async () => {
    const allRecordsData = (
      await $api.get("records", {
        params: {
          page: options.pageNumber,
        },
      })
    ).data as {
      records: IRecord[];
      pagesTotal: number;
      itemsTotal: number;
    };

    setAllRecords(allRecordsData.records);
    setOptions({ ...options, pagesTotal: allRecordsData.pagesTotal });
    setItemsTotal(allRecordsData.itemsTotal);

    if (allRecordsData.records.length > 0) {
      const lastRecord = (
        await $api.get(`records/${allRecordsData.records[0]._id}`)
      ).data;

      setLastRecord(lastRecord);
    }
  };

  useEffect(() => {
    fetchRecords();
  }, [options.pageNumber]);

  // Quantity plates
  const q = getQuantities(lastRecord);

  const qPlates = [
    {
      title: "Total Items",
      icon: <CategoryOutlinedIcon />,
      color: "#0CBAD5",
      quantity: itemsTotal,
    },
    {
      title: "Out of Stock",
      icon: <CancelOutlinedIcon />,
      color: "#c64d4b",
      quantity: q.out,
    },
    {
      title: "Low Stock",
      icon: <WarningAmberIcon />,
      color: "#c86900",
      quantity: q.low,
    },
    {
      title: "Well Stocked",
      icon: <TaskAltIcon />,
      color: "#7ebf00",
      quantity: q.good,
    },
  ];

  // Low plates
  const lowItems =
    lastRecord?.items?.filter((i) => i.current! < i.minimum) || [];
  const maxDigits = getMaxDigits(lowItems, "minimum") * 2 + 1; // curr + / + min

  // Table setup
  const headers = ["Completed by Agent", "Date", "Missing items"];
  const tableData = allRecords.map((r) => [
    <div style={{ display: "flex", alignItems: "center" }}>
      <AccountCircleIcon
        style={{ width: "35px", height: "35px", marginRight: "15px" }}
      />
      <div>{r.agent}</div>
    </div>,
    getDateTime(r.completed),
    r.missing,
    `/records/${r._id}`,
  ]);

  return (
    <div className="homepage-container">
      <div className="title-container">
        <div className="title">
          <div>
            <RocketLaunchOutlinedIcon />
          </div>
          <h1>Dashboard</h1>
        </div>

        <StyledTooltip
          title="Add items before counting them!"
          placement="bottom"
          disabled={itemsTotal !== 0}
        >
          <div>
            <StyledButton
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => navigate({ to: "/records/new" })}
              disabled={itemsTotal === 0}
            >
              New Stock Take
            </StyledButton>
          </div>
        </StyledTooltip>
      </div>

      <div className="quantity-plates-container">
        {qPlates.map((p) => (
          <QuantityPlate key={p.title} {...p} />
        ))}
      </div>
      <ElementsContainer>
        <p className="low-items-title">Stock Replenishment List</p>
        {lowItems.length ? (
          <div className="low-items-container">
            {lowItems.map((i) => (
              <LowItem
                key={i.name}
                name={i.name}
                current={i.current!}
                minimum={i.minimum}
                maxDigits={maxDigits}
              />
            ))}
          </div>
        ) : (
          <EmptyPlaceholder message="All caught up! No items to restock or order." />
        )}
      </ElementsContainer>
      <BodySection
        title="Stock Take History"
        description="History of completed inventory checks"
        icon={<HistoryOutlinedIcon />}
        hideIndent={tableData.length === 0}
      >
        {tableData.length ? (
          <PaginatedTable
            headers={headers}
            data={tableData}
            keyIndex={3}
            linkIndex={3}
            page={options.pageNumber}
            pages={options.pagesTotal}
            setPage={(page) => setOptions({ ...options, pageNumber: page })}
          />
        ) : (
          <EmptyPlaceholder
            message="No stock take records found..."
            icon={<FcDeleteDatabase />}
          />
        )}
      </BodySection>
    </div>
  );
}
