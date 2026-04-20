export type IRawApiData = Record<string, unknown>;

export type DropdownItem = string | Record<string, unknown>;

export type DropdownApiData = DropdownItem[] | {docs?: DropdownItem[]};
