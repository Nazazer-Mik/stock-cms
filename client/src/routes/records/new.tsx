import {
  createFileRoute,
  Link,
  useLoaderData,
  useNavigate,
} from "@tanstack/react-router";
import { getDateTime } from "../../utils";
import "../../styles/newRecord.scss";
import { StyledButton } from "../../components/StyledButton";
import ArrowBackOutlinedIcon from "@mui/icons-material/ArrowBackOutlined";
import ItemRecord from "../../components/ItemRecord";
import SaveOutlinedIcon from "@mui/icons-material/SaveOutlined";
import { FormEvent, useState } from "react";
import { IItem } from "../../models/IItem";
import $api from "../../http/axios-client";
import { usePopup } from "../../components/PopupWindow";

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
  const [items, setItems] = useState<IItem[]>(itemsFetched);

  const showPopup = usePopup();

  const navigate = useNavigate({ from: "/records/new" });

  const submitRecord = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const formData = new FormData(e.currentTarget);
      const fullData = [] as any;

      formData.forEach((val, key) => {
        const item = items.filter((i) => i._id === key)[0];
        fullData.push({
          _id: key,
          name: item.name,
          minimum: item.minimum,
          current: val || 0,
        });
      });

      await $api.post("records", {
        items: fullData,
      });

      showPopup("Record submitted successfully!", "SUCCESS");
      navigate({ to: "/" });
    } catch (e) {
      showPopup("Ooops! Something went wrong!", "FAILURE");
      console.log(e);
    }
  };

  return (
    <form onSubmit={submitRecord}>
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
          <StyledButton
            variant="contained"
            startIcon={<SaveOutlinedIcon />}
            type="submit"
          >
            Submit Record
          </StyledButton>
        </div>
        <div className="block-container">
          <div className="items-container">
            {items.map((i) => (
              <ItemRecord {...i} key={i._id} />
            ))}
          </div>
        </div>
      </div>
    </form>
  );
}
