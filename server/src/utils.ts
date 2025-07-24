export interface IParams {
  search: string;
  page: number;
}

export function convertNameToInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0] + ".")
    .join(" ");
}
