import { createFileRoute } from "@tanstack/react-router";
import "../styles/items.scss";
import BodySection from "../components/BodySection";
import InventoryIcon from "@mui/icons-material/Inventory";
import { useState } from "react";
import { ITableOptions } from "../utils";

export const Route = createFileRoute("/items")({
  component: RouteComponent,
});

function RouteComponent() {
  const [options, setOptions] = useState<ITableOptions>({
    pageNumber: 1,
    pagesTotal: 1,
    search: "",
  });

  return (
    <div className="items-page-container">
      <BodySection
        title="Stock Items Management"
        description="Add, remove or edit items used in stock takes"
        icon={<InventoryIcon />}
        searchValue={options.search}
        searchPlaceholder="Search items..."
        setSearchValue={(v) => setOptions({ ...options, search: v })}
      >
        .
      </BodySection>
    </div>
  );
}
