'use client';

import {useCallback, useState, useEffect} from 'react';
import {useRouter, useSearchParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {
	IAuditLog,
	IAuditLogQueryParams,
	IUseAuditLogsParams,
	IUseAuditLogsWithPagination
} from '@settings/_lib/models/audit-log.interface';
import {AUDIT_LOG_LINKS} from '@settings/_lib/constants/api';

export const useAuditLogs = ({
	queryParams = {},
	shouldHitApi = true
}: IUseAuditLogsParams = {}): IUseAuditLogsWithPagination => {
	const router = useRouter();
	const searchParams = useSearchParams();
	const [showNextButton, setShowNextButton] = useState(true);

	const nextId = searchParams.get('next_id');
	const prevId = searchParams.get('prev_id');

	const searchTerm = searchParams.get('search') || searchParams.get('term');
	const moduleParam = searchParams.get('module');
	const dateFrom = searchParams.get('date_from');
	const dateTo = searchParams.get('date_to');
	const actionType = searchParams.getAll('action_type');
	const buildQueryString = (params: IAuditLogQueryParams): string => {
		const searchParams = new URLSearchParams();

		Object.entries(params).forEach(([key, value]) => {
			if (value === undefined || value === null || value === '') return;
			if (key === 'action_type') {
				const values = Array.isArray(value) ? value : [String(value)];
				values.forEach((v) => {
					if (v !== undefined && v !== null && v !== '') {
						searchParams.append('action_type', String(v));
					}
				});

				return;
			}
			searchParams.append(key, String(value));
		});

		const queryString = searchParams.toString();

		return queryString ? `?${queryString}` : '';
	};

	const mergedQueryParams = {
		...queryParams,
		...(searchTerm && {query: searchTerm}),
		...(moduleParam && {module: moduleParam}),
		...(dateFrom && {date_from: dateFrom}),
		...(dateTo && {date_to: dateTo}),
		...(actionType?.length ? {action_type: actionType} : {}),
		...(nextId && {next_id: nextId}),
		...(prevId && {prev_id: prevId})
	};

	const queryString = buildQueryString(mergedQueryParams);
	const url = `${AUDIT_LOG_LINKS.GET_AUDIT_LOGS}${queryString}`;
	const fetchResult = useKbFetch<IAuditLog[]>({
		url,
		shouldHitApi
	});

	const syncPaginationWithData = () => {
		if (fetchResult.data !== undefined) {
			if (!fetchResult.data.length) {
				if (prevId) {
					const params = new URLSearchParams(searchParams);
					params.delete('next_id');
					params.delete('prev_id');
					router.push(`?${params.toString()}`);

					return;
				} else if (nextId) {
					setShowNextButton(false);
					router.back();

					return;
				}
			} else {
				setShowNextButton(true);
			}
		}
	};

	useEffect(() => {
		syncPaginationWithData();
	}, [fetchResult.data, nextId, prevId, searchParams, router]);

	const handleNextPage = useCallback(() => {
		if (fetchResult.data && fetchResult.data.length > 0) {
			const lastItem = fetchResult.data[fetchResult.data.length - 1];
			const params = new URLSearchParams(searchParams);
			params.set('next_id', lastItem._id);
			params.delete('prev_id');
			router.push(`?${params.toString()}`);
		}
	}, [fetchResult.data, searchParams, router]);

	const handlePrevPage = useCallback(() => {
		if (fetchResult.data && fetchResult.data.length > 0) {
			const firstItem = fetchResult.data[0];
			const params = new URLSearchParams(searchParams);
			params.set('prev_id', firstItem._id);
			params.delete('next_id');
			router.push(`?${params.toString()}`);
		}
	}, [fetchResult.data, searchParams, router]);

	const resetPagination = useCallback(() => {
		const params = new URLSearchParams(searchParams);
		params.delete('next_id');
		params.delete('prev_id');
		setShowNextButton(true);
		router.push(`?${params.toString()}`);
	}, [searchParams, router]);

	const canGoNext =
		showNextButton &&
		Boolean(fetchResult.data && fetchResult.data.length > 0);
	const canGoPrev =
		Boolean(nextId || prevId) &&
		Boolean(fetchResult.data && fetchResult.data.length > 0);

	return {
		...fetchResult,
		handleNextPage,
		handlePrevPage,
		canGoNext,
		canGoPrev,
		resetPagination
	};
};
