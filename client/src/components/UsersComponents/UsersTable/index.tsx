import BodySection from "../../BodySection";
import { getDateTime } from "../../../utils";
import PaginatedTable from "../../PaginatedTable";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import { useUsersStore } from "../../../store/users-store";

export default function UsersTable() {
  const { users, usersOptions, setUserPage, setUserSearch } = useUsersStore();

  const usersTableHeader = [
    "Full name",
    "Email address",
    "Account enabled",
    "Last login",
    "Date joined",
  ];

  const usersArray = users.length
    ? users.map((u) => [
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-start",
          }}
        >
          <AccountCircleIcon
            style={{ width: "35px", height: "35px", marginRight: "15px" }}
          />
          {u.name}
        </div>,
        u.email,
        u.activated ? (
          <div className="info-circle green">
            <p>Yes</p>
          </div>
        ) : (
          <div className="info-circle red">
            <p>No</p>
          </div>
        ),
        getDateTime(u.lastLogin),
        getDateTime(u.joined),
      ])
    : null;

  return (
    <BodySection
      title="User Management"
      description="Control and update user account information"
      icon={<PeopleAltIcon />}
      searchPlaceholder="Search users..."
      searchValue={usersOptions.search}
      setSearchValue={setUserSearch}
    >
      <PaginatedTable
        headers={usersTableHeader}
        data={usersArray}
        pages={usersOptions.pagesTotal}
        keyIndex={1}
        page={usersOptions.pageNumber}
        setPage={setUserPage}
      />
    </BodySection>
  );
}
