import { ReactNode } from "react";
import "./styles.scss";
import LightSearch from "../../LightSearch";
import SearchIcon from "@mui/icons-material/Search";

interface IUsersBodySectionParams {
  title: string;
  description: string;
  icon: ReactNode;
  searchPlaceholder: string;
  children: ReactNode;
  searchValue: string;
  setSearchValue: (val: string) => void;
}

export default function UsersBodySection({
  title,
  description,
  icon,
  searchPlaceholder,
  children,
  searchValue,
  setSearchValue,
}: IUsersBodySectionParams) {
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
        <div className="search">
          <SearchIcon />
          <LightSearch
            placeholder={searchPlaceholder}
            value={searchValue}
            setValue={setSearchValue}
          />
        </div>
      </div>
      <div className="section-body">{children}</div>
    </div>
  );
}
