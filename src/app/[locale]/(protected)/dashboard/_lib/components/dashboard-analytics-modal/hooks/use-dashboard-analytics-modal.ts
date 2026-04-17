'use client';

import React, {useState, useEffect} from 'react';
import {useSearchParams} from 'next/navigation';
import {useTranslations} from 'next-intl';
import {useDashboardLocale} from '@dashboard/_lib/hooks/use-dashboard-locale';
import {KbTruncatedText} from '@bloovo/web-core/ui';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {
	buildModalFetchUrl,
	buildModalExportUrl
} from '@dashboard/_lib/utils/analytics-modal-schemas/dashboard-modal-export';
import {
	ANALYTICS_MODAL_DEFAULT_PAGE,
	ANALYTICS_MODAL_DEFAULT_SORT
} from '@dashboard/_lib/constants/dashboard-analytics-modal.constants';
import {
	IDashboardAnalyticsModalHookArgs,
	IDashboardModalResponse,
	IModalColumnDef,
	IModalInlineFilter,
	IUseDashboardAnalyticsModal,
	FilterValues,
	SortOrder
} from '@dashboard/_lib/models/dashboard-analytics-modal.interface';

export const useDashboardAnalyticsModal = ({
	schema,
	params,
	opened
}: IDashboardAnalyticsModalHookArgs): IUseDashboardAnalyticsModal => {
	const t = useTranslations('dashboard');
	const locale = useDashboardLocale();
	const searchParams = useSearchParams();

	const [page, setPage] = useState(ANALYTICS_MODAL_DEFAULT_PAGE);
	const [search, setSearch] = useState('');
	const [sortOrder, setSortOrder] = useState<SortOrder>(ANALYTICS_MODAL_DEFAULT_SORT);
	const [filterValues, setFilterValues] = useState<FilterValues>({});

	useEffect(() => {
		if (!opened) {
			setPage(ANALYTICS_MODAL_DEFAULT_PAGE);
			setSearch('');
			setSortOrder(ANALYTICS_MODAL_DEFAULT_SORT);
			setFilterValues({});
		}
	}, [opened, schema?.id]);

	const resolvedColumns: IModalColumnDef[] = schema
		? typeof schema.columns === 'function'
			? schema.columns(params)
			: schema.columns
		: [];

	const resolvedFilters: IModalInlineFilter[] = schema?.filterFields
		? typeof schema.filterFields === 'function'
			? schema.filterFields(params)
			: schema.filterFields
		: [];

	const title = schema ? schema.getTitle(t, params) : '';

	const state = {page, search, sortOrder, filterValues};

	const exportUrl = schema && opened ? buildModalExportUrl(schema, params, state, searchParams) : null;

	const fetchUrl = schema && opened ? buildModalFetchUrl(schema, params, state, searchParams) : null;

	const {data: rawData, isLoading} = useKbFetch<IDashboardModalResponse>({
		url: fetchUrl ?? '',
		shouldHitApi: !!fetchUrl,
		swrOptions: {revalidateOnMount: true, keepPreviousData: true}
	});

	const mapped =
		schema && rawData ? schema.mapResponse(rawData, params, locale, t) : {rows: [], totalDocs: 0, limit: 10};

	const totalPages = mapped.limit > 0 ? Math.ceil(mapped.totalDocs / mapped.limit) : 0;

	const tableHead = resolvedColumns.map((col) => ({key: col.key, value: t(col.headerKey)}));

	const tableRows = mapped.rows.length
		? mapped.rows.map((row) =>
				resolvedColumns.map((col) => {
					if (col.render) {
						return {key: col.key, value: col.render(row, locale)};
					}
					const text = String(row[col.key] ?? '');

					return {
						key: col.key,
						value: React.createElement(KbTruncatedText, {
							tooltipText: text || '—',
							textSchema: {size: 'md', c: 'misc.4', maw: 150},
							children: text || '—'
						})
					};
				})
			)
		: undefined;

	const handleSearch = (value: string): void => {
		setSearch(value);
		setPage(ANALYTICS_MODAL_DEFAULT_PAGE);
	};

	const handleSortChange = (order: SortOrder): void => {
		setSortOrder(order);
		setPage(ANALYTICS_MODAL_DEFAULT_PAGE);
	};

	const handleFilterChange = (key: string, value: string | number | boolean | null): void => {
		setFilterValues((prev) => ({...prev, [key]: value}));
		setPage(ANALYTICS_MODAL_DEFAULT_PAGE);
	};

	const handleReset = (): void => {
		setSearch('');
		setSortOrder(ANALYTICS_MODAL_DEFAULT_SORT);
		setFilterValues({});
		setPage(ANALYTICS_MODAL_DEFAULT_PAGE);
	};

	const handleNextPage = (): void => setPage((prev) => prev + 1);
	const handlePrevPage = (): void => setPage((prev) => prev - 1);

	return {
		title,
		tableHead,
		tableRows,
		isLoading,
		totalDocs: mapped.totalDocs,
		totalPages,
		resolvedFilters,
		exportUrl,
		search,
		sortOrder,
		filterValues,
		page,
		canGoNext: page < totalPages,
		canGoPrev: page > 1,
		handleSearch,
		handleSortChange,
		handleFilterChange,
		handleReset,
		handleNextPage,
		handlePrevPage
	};
};

export default useDashboardAnalyticsModal;
