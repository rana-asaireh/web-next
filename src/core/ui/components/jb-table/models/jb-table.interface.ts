import {ReactNode} from 'react';

export type IJbTableHead = {
	key: string;
	value: string;
}[];

export type IJbTableRow = {
	key: string;
	value: string | number | ReactNode | undefined;
}[];
export type IJbTableBodyRow = IJbTableRow[] | undefined;
