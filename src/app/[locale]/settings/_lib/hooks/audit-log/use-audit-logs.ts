'use client';

import {useCallback, useState, useEffect} from 'react';
import {useRouter, useSearchParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {
	IAuditLog,
	IUseAuditLogsWithPagination
} from '@settings/_lib/models/audit-log.interface';
import {AUDIT_LOG_LINKS} from '@settings/_lib/constants/api';

/**
 * React hook to fetch and paginate audit logs using cursor-like params `next_id` and `prev_id`.
 * It keeps URL search params in sync with the current page and guards against empty states
 * by self-correcting pagination when reaching list boundaries.
 *
 * @returns IUseAuditLogsWithPagination
 * - data, isLoading, error (from useKbFetch)
 * - canGoNext, canGoPrev: navigation availability flags
 * - handleNextPage, handlePrevPage: page navigation handlers
 * - resetPagination: clears pagination params
 * - totalDocs: number of records in the current page
 */
export const useAuditLogs = ({
	isSecureAuditChanges
}: {
	isSecureAuditChanges: boolean;
}): IUseAuditLogsWithPagination => {
	const router = useRouter();
	const searchParams = useSearchParams();
	const [showNextButton, setShowNextButton] = useState(true);
	const [isSyncingPagination, setIsSyncingPagination] = useState(false);

	const nextId = searchParams.get('next_id');
	const prevId = searchParams.get('prev_id');
	const params = new URLSearchParams(searchParams);
	const queryString = params.toString();

	const url = isSecureAuditChanges
		? `${AUDIT_LOG_LINKS.GET_AUDIT_LOGS_SECURITY}?${queryString}`
		: `${AUDIT_LOG_LINKS.GET_AUDIT_LOGS}?${queryString}`;
	const fetchResult = useKbFetch<IAuditLog[]>({
		url
	});

	/**
	 * Keeps pagination UI and URL params consistent with the fetched page data.
	 * If a page becomes empty due to boundary navigation, it auto-corrects by
	 * removing cursor params or navigating back to a valid page.
	 */
	const syncPaginationWithData = useCallback(() => {
		if (!fetchResult?.data) return;
		if (fetchResult?.data?.length) return setShowNextButton(true);
		if (prevId) {
			const params = new URLSearchParams(searchParams);
			params.delete('next_id');
			params.delete('prev_id');
			setIsSyncingPagination(true);
			router.push(`?${params.toString()}`);

			return;
		} else if (nextId) {
			setShowNextButton(false);
			setIsSyncingPagination(true);
			router.back();

			return;
		}
	}, [fetchResult.data, nextId, prevId, searchParams, router]);

	useEffect(() => {
		syncPaginationWithData();
	}, [syncPaginationWithData]);

	// Stop showing empty state flicker while pagination self-corrects
	useEffect(() => {
		if (fetchResult?.data && fetchResult.data.length > 0) {
			setIsSyncingPagination(false);
		}
	}, [fetchResult.data]);

	useEffect(() => {
		// When pagination params are cleared, end syncing state
		if (!nextId && !prevId) {
			setIsSyncingPagination(false);
		}
	}, [nextId, prevId]);

	/**
	 * Navigate to the next page by setting `next_id` to the last item id
	 * and clearing `prev_id`.
	 */
	const handleNextPage = useCallback(() => {
		if (fetchResult.data && fetchResult.data.length > 0) {
			const lastItem = fetchResult.data[fetchResult.data.length - 1];
			const params = new URLSearchParams(searchParams);
			params.set('next_id', lastItem._id);
			params.delete('prev_id');
			router.push(`?${params.toString()}`);
		}
	}, [fetchResult.data, searchParams, router]);

	/**
	 * Navigate to the previous page by setting `prev_id` to the first item id
	 * and clearing `next_id`.
	 */
	const handlePrevPage = useCallback(() => {
		if (fetchResult.data && fetchResult.data.length > 0) {
			const firstItem = fetchResult.data[0];
			const params = new URLSearchParams(searchParams);
			params.set('prev_id', firstItem._id);
			params.delete('next_id');
			router.push(`?${params.toString()}`);
		}
	}, [fetchResult.data, searchParams, router]);

	/**
	 * Clears both `next_id` and `prev_id` and returns to the first page state.
	 */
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

	// using next_id and prev_id to handle pagination
	const totalDocs = fetchResult?.data?.length || 0;
	// Keep loading state true while adjusting pagination to avoid brief empty state
	const isLoading = Boolean(fetchResult.isLoading || isSyncingPagination);
	const {data, error} = fetchResult || {data: [], error: null};

	return {
		data,
		error,
		isLoading,
		handleNextPage,
		handlePrevPage,
		canGoNext,
		canGoPrev,
		resetPagination,
		totalDocs
	};
};
