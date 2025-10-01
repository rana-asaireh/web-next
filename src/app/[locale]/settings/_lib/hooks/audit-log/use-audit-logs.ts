'use client';

import {useCallback, useState, useEffect} from 'react';
import {useRouter, useSearchParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {
	IAuditLog,
	IAuditLogQueryParams
} from '../../models/audit-log.interface';
import {AUDIT_LOG_LINKS} from '../../constants/api';
import {IUseKbFetchResponse} from '@bloovo/web-core/models';

interface IUseAuditLogsParams {
	queryParams?: IAuditLogQueryParams;
	shouldHitApi?: boolean;
}

interface IUseAuditLogsWithPagination extends IUseKbFetchResponse<IAuditLog[]> {
	handleNextPage: () => void;
	handlePrevPage: () => void;
	canGoNext: boolean;
	canGoPrev: boolean;
	resetPagination: () => void;
}

export const useAuditLogs = ({
	queryParams = {},
	shouldHitApi = true
}: IUseAuditLogsParams = {}): IUseAuditLogsWithPagination => {
	const router = useRouter();
	const searchParams = useSearchParams();
	const [showNextButton, setShowNextButton] = useState(true);

	// Get pagination params from URL
	const nextId = searchParams.get('next_id');
	const prevId = searchParams.get('prev_id');

	// Get search params from URL
	const searchTerm = searchParams.get('search') || searchParams.get('term');
	const moduleParam = searchParams.get('module');
	const dateFrom = searchParams.get('date_from');
	const dateTo = searchParams.get('date_to');
	const actionType = searchParams.getAll('action_type');
	const buildQueryString = (params: IAuditLogQueryParams): string => {
		// console.log('build query string');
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

	// Merge URL search and pagination params with query params
	const mergedQueryParams = {
		...queryParams,
		// Search parameters
		...(searchTerm && {query: searchTerm}),
		...(moduleParam && {module: moduleParam}),
		...(dateFrom && {date_from: dateFrom}),
		...(dateTo && {date_to: dateTo}),
		...(actionType?.length ? {action_type: actionType} : {}),
		// Pagination parameters
		...(nextId && {next_id: nextId}),
		...(prevId && {prev_id: prevId})
	};

	const queryString = buildQueryString(mergedQueryParams);
	// console.log('query string', queryString);
	const url = `${AUDIT_LOG_LINKS.GET_AUDIT_LOGS}${queryString}`;
	// console.log('url', url);
	const fetchResult = useKbFetch<IAuditLog[]>({
		url,
		shouldHitApi
	});

	// Handle data response to determine button visibility (matching Angular logic)
	useEffect(() => {
		if (fetchResult.data !== undefined) {
			// If there is no data returned
			if (!fetchResult.data.length) {
				// If we have prev_id, we went back before first page, reset ids
				if (prevId) {
					const params = new URLSearchParams(searchParams);
					params.delete('next_id');
					params.delete('prev_id');
					router.push(`?${params.toString()}`);

					return;
				} else if (nextId) {
					// If we have next_id we went after last page, hide next button and go back
					setShowNextButton(false);
					router.back();

					return;
				}
			} else {
				// We have data, show next button
				setShowNextButton(true);
			}
		}
	}, [fetchResult.data, nextId, prevId, searchParams, router]);

	// Pagination handlers that update URL
	const handleNextPage = useCallback(() => {
		if (fetchResult.data && fetchResult.data.length > 0) {
			const lastItem = fetchResult.data[fetchResult.data.length - 1];
			const params = new URLSearchParams(searchParams);
			params.set('next_id', lastItem._id);
			params.delete('prev_id'); // Remove prev_id when going forward
			router.push(`?${params.toString()}`);
		}
	}, [fetchResult.data, searchParams, router]);

	const handlePrevPage = useCallback(() => {
		if (fetchResult.data && fetchResult.data.length > 0) {
			const firstItem = fetchResult.data[0];
			const params = new URLSearchParams(searchParams);
			params.set('prev_id', firstItem._id);
			params.delete('next_id'); // Remove next_id when going back
			router.push(`?${params.toString()}`);
		}
	}, [fetchResult.data, searchParams, router]);

	// Reset pagination by clearing URL params
	const resetPagination = useCallback(() => {
		const params = new URLSearchParams(searchParams);
		params.delete('next_id');
		params.delete('prev_id');
		setShowNextButton(true); // Reset next button visibility
		router.push(`?${params.toString()}`);
	}, [searchParams, router]);

	// Determine if we can navigate (matching Angular logic)
	const canGoNext =
		showNextButton &&
		Boolean(fetchResult.data && fetchResult.data.length > 0);
	const canGoPrev =
		Boolean(nextId || prevId) &&
		Boolean(fetchResult.data && fetchResult.data.length > 0); // Show prev button if we have pagination params AND data

	return {
		...fetchResult,
		handleNextPage,
		handlePrevPage,
		canGoNext,
		canGoPrev,
		resetPagination
	};
};
