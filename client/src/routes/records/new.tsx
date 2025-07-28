import { createFileRoute, Link, useLoaderData } from "@tanstack/react-router";
import { getDateTime } from "../../utils";
import "../../styles/newRecord.scss";
import { StyledButton } from "../../components/StyledButton";
import ArrowBackOutlinedIcon from "@mui/icons-material/ArrowBackOutlined";
import ItemRecord from "../../components/ItemRecord";
import SaveOutlinedIcon from "@mui/icons-material/SaveOutlined";
import { useState } from "react";
import { IItem } from "../../models/IItem";
import $api from "../../http/axios-client";

async function fetchItems() {
  const itemsRes = await $api.get("items", {
    params: {
      search: "",
      pageSize: "max",
    },
  });
  return itemsRes.data.items ?? [];
}

export const Route = createFileRoute("/records/new")({
  loader: fetchItems,
  component: RouteComponent,
});

function RouteComponent() {
  const itemsFetched = Route.useLoaderData();
  console.log(itemsFetched);
  const [items, setItems] = useState<IItem[]>(itemsFetched);
  //   const [items, setItems] = useState<IItem[]>([]);

  return (
    <div className="new-record-page-container">
      <div className="title">
        <Link to="/">
          <StyledButton variant="text" startIcon={<ArrowBackOutlinedIcon />}>
            Back
          </StyledButton>
        </Link>
        <p>
          Complete Stock Take for <b>{getDateTime(Date())}</b>
        </p>
        <StyledButton variant="contained" startIcon={<SaveOutlinedIcon />}>
          Submit Record
        </StyledButton>
      </div>
      <div className="block-container">
        <div className="items-container">
          {items.map((i) => (
            <ItemRecord {...i} />
          ))}
        </div>
      </div>
    </div>
  );
}
