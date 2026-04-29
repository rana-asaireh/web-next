import React from 'react';
import {ValuesTypes} from '@bloovo/web-core/ui';

export type FilterValues = Record<string, string | number | boolean | null>;
export type InputChangeValue = ValuesTypes | null | undefined;
export type SortOrder = 'asc' | 'desc';

export interface IModalColumnDef {
	key: string;
	headerKey: string;
	fitContent?: boolean;
	isDate?: boolean;
	render?: (row: Record<string, unknown>, locale: string) => React.ReactNode;
}

export type IModalInlineFilterType = 'date' | 'switch' | 'dropdown';

export interface IModalInlineFilter {
	key: string;
	type: IModalInlineFilterType;
	labelKey: string;
	config?: Record<string, unknown>;
}

export interface IDashboardAnalyticsModalParams {
	title?: string;
	titleKey?: string;
	stageKey?: string;
	stageOrder?: number;
	isInternal?: boolean;
	jobStatus?: string;
	jobSection?: string;
	isRejectedOffer?: boolean;
	lastStageKey?: string;
	dashboardQueryString?: string;
}

export interface IDashboardAnalyticsModalState {
	page: number;
	search: string;
	sortOrder: SortOrder;
	filterValues: FilterValues;
}

export interface IDashboardAnalyticsModalSchema {
	id: string;
	getTitle: (t: (key: string) => string, params: IDashboardAnalyticsModalParams) => string;
	search: {
		show: boolean;
		type?: 'text' | 'dropdown';
		placeholderKey?: string;
		searchKey?: string;
		api?: string | ((params: IDashboardAnalyticsModalParams) => string);
	};
	sort?: boolean;
	filterFields?: IModalInlineFilter[] | ((params: IDashboardAnalyticsModalParams) => IModalInlineFilter[]);
	columns: IModalColumnDef[] | ((params: IDashboardAnalyticsModalParams) => IModalColumnDef[]);
	getEndpoint: (params: IDashboardAnalyticsModalParams) => string;
	buildQueryParams: (
		params: IDashboardAnalyticsModalParams,
		state: IDashboardAnalyticsModalState
	) => Record<string, string | number | boolean>;
	mapResponse: (
		raw: IDashboardModalResponse,
		params: IDashboardAnalyticsModalParams,
		locale: string,
		t: (key: string) => string
	) => IDashboardModalMapped;
	export?: {getEndpoint: (params: IDashboardAnalyticsModalParams) => string};
}

export interface IDashboardModalResponse {
	docs?: Record<string, unknown>[];
	hits?: {
		hits: {_source: Record<string, unknown>; _id?: string}[];
		total?: {value: number} | number;
	};
	totalDocs?: number;
	limit?: number;
	page?: number;
}

export interface IDashboardModalMapped {
	rows: Record<string, unknown>[];
	totalDocs: number;
	limit: number;
}

export interface IDashboardAnalyticsModalHookArgs {
	schema: IDashboardAnalyticsModalSchema | null;
	params: IDashboardAnalyticsModalParams;
	opened: boolean;
}

export interface IUseDashboardAnalyticsModal {
	title: string;
	tableHead: {key: string; value: string}[];
	tableRows: {key: string; value: React.ReactNode}[][] | undefined;
	isLoading: boolean;
	totalDocs: number;
	totalPages: number;
	resolvedFilters: IModalInlineFilter[];
	exportUrl: string | null;
	search: string;
	sortOrder: SortOrder;
	filterValues: FilterValues;
	page: number;
	canGoNext: boolean;
	canGoPrev: boolean;
	handleSearch: (value: string) => void;
	handleSortChange: (order: SortOrder) => void;
	handleFilterChange: (key: string, value: string | number | boolean | null) => void;
	handleReset: () => void;
	handleNextPage: () => void;
	handlePrevPage: () => void;
}

export interface IDashboardAnalyticsModalProps {
	schema: IDashboardAnalyticsModalSchema | null;
	params: IDashboardAnalyticsModalParams;
	opened: boolean;
	onClose: () => void;
}

export interface IUseAnalyticsModalToolbarArgs {
	schema: IDashboardAnalyticsModalSchema | null;
	params: IDashboardAnalyticsModalParams;
	resolvedFilters: IModalInlineFilter[];
	filterValues: FilterValues;
	onSearch: (value: string) => void;
	onFilterChange: (key: string, value: string | number | boolean | null) => void;
	onReset: () => void;
}

export interface IUseAnalyticsModalToolbar {
	methods: import('react-hook-form').UseFormReturn<Record<string, string | number | boolean | null>>;
	searchInputSchema: import('@bloovo/web-core/ui').InputSchema | null;
	filterSchema: import('@bloovo/web-core/ui').InputSchema[];
	handleSearchTextChange: (args: {inputName: string; inputValue?: InputChangeValue}) => void;
	handleSearchSubmit: () => void;
	handleFilterInputChange: (args: {inputName: string; inputValue?: InputChangeValue}) => void;
	handleToolbarReset: () => void;
}

export interface IAnalyticsModalToolbarProps {
	schema: IDashboardAnalyticsModalSchema | null;
	params: IDashboardAnalyticsModalParams;
	sortOrder: SortOrder;
	filterValues: FilterValues;
	resolvedFilters: IModalInlineFilter[];
	exportUrl: string | null;
	onSearch: (value: string) => void;
	onSortChange: (order: SortOrder) => void;
	onFilterChange: (key: string, value: string | number | boolean | null) => void;
	onReset: () => void;
}

export interface IAnalyticsModalTableProps {
	isLoading: boolean;
	tableHead: {key: string; value: string}[];
	tableRows: {key: string; value: React.ReactNode}[][] | undefined;
}

export interface IAnalyticsModalPaginationProps {
	page: number;
	totalPages: number;
	isLoading: boolean;
	canGoNext: boolean;
	canGoPrev: boolean;
	onNext: () => void;
	onPrev: () => void;
}

export interface IAnalyticsModalExportProps {
	exportUrl: string | null;
}

export interface IModalActiveState {
	schema: IDashboardAnalyticsModalSchema;
	params: IDashboardAnalyticsModalParams;
}
