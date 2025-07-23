import { useEffect, useState } from "react";
import UsersBodySection from "../UserBodySection";
import $api from "../../../http/axios-client";
import {
  DEFAULT_TABLE_OPTIONS,
  getDateTime,
  ITableOptions,
} from "../../../utils";
import { useDebounce } from "@uidotdev/usehooks";
import { IUser } from "../../../models/IUser";
import PaginatedTable from "../../PaginatedTable";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";

interface ITableUser extends IUser {
  activated: boolean;
  lastLogin: string;
}

export default function UsersTable() {
  const [usersData, setUsersData] = useState<{
    users: ITableUser[];
    options: ITableOptions;
  }>({
    users: [],
    options: { ...DEFAULT_TABLE_OPTIONS },
  });
  const debouncedUserSearch = useDebounce(usersData.options.search, 300);

  const usersTableHeader = [
    "Full name",
    "Email address",
    "Account enabled",
    "Last login",
    "Date joined",
  ];
  const usersArray = usersData.users.length
    ? usersData.users.map((u) => [
        u.name,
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

  useEffect(() => {
    try {
      (async () => {
        const usersDataRes = (
          await $api.get("users", {
            params: {
              search: usersData.options.search,
              page: usersData.options.pageNumber,
            },
          })
        ).data;

        setUsersData({
          users: usersDataRes.users,
          options: {
            ...usersData.options,
            pagesTotal: usersDataRes.options.pagesTotal,
          },
        });
      })();
    } catch (e) {
      console.log(e);
    }
  }, [debouncedUserSearch, usersData.options.pageNumber]);

  return (
    <UsersBodySection
      title="User Management"
      description="Control and update user account information"
      icon={<PeopleAltIcon />}
      searchPlaceholder="Search users..."
      searchValue={usersData.options.search}
      setSearchValue={(val: string) =>
        setUsersData({
          ...usersData,
          options: { ...usersData.options, search: val },
        })
      }
    >
      <PaginatedTable
        headers={usersTableHeader}
        data={usersArray}
        pages={usersData.options.pagesTotal}
        keyIndex={1}
        page={usersData.options.pageNumber}
        setPage={(v) =>
          setUsersData({
            ...usersData,
            options: { ...usersData.options, pageNumber: v },
          })
        }
      />
    </UsersBodySection>
  );
}
