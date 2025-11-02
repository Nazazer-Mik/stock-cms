import { ReactNode } from "react";
import "./styles.scss";
import LightSearch from "../LightSearch";
import SearchIcon from "@mui/icons-material/Search";

interface IBodySectionParams {
  title: string;
  description: string;
  icon: ReactNode;
  searchPlaceholder?: string;
  children: ReactNode;
  searchValue?: string;
  setSearchValue?: (val: string) => void;
  hideIndent?: boolean;
}

export default function BodySection({
  title,
  description,
  icon,
  searchPlaceholder,
  children,
  searchValue,
  setSearchValue,
  hideIndent = false,
}: IBodySectionParams) {
  return (
    <div className="users-section-container">
      <div className="section-header">
        <div className="description">
          <div className="title">
            {icon}
            <p>{title}</p>
          </div>
          <div className="sub-title">{description}</div>
        </div>
        {searchPlaceholder && (
          <div className="search">
            <SearchIcon />
            <LightSearch
              placeholder={searchPlaceholder}
              value={searchValue as string}
              setValue={setSearchValue as () => void}
            />
          </div>
        )}
      </div>
      <div
        className="section-body"
        style={{ marginTop: hideIndent ? "0" : "5vh" }}
      >
        {children}
      </div>
    </div>
  );
}
