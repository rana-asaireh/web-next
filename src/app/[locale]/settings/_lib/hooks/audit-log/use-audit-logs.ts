'use client';

import {useCallback, useState, useEffect} from 'react';
import {useRouter, useSearchParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {
	IAuditLog,
	IUseAuditLogsWithPagination
} from '@settings/_lib/models/audit-log.interface';
import {AUDIT_LOG_LINKS} from '@settings/_lib/constants/api';

export const useAuditLogs = ({
	security_change
}: {
	security_change: boolean;
}): IUseAuditLogsWithPagination => {
	const router = useRouter();
	const searchParams = useSearchParams();
	const [showNextButton, setShowNextButton] = useState(true);
	const [isSyncingPagination, setIsSyncingPagination] = useState(false);

	const nextId = searchParams.get('next_id');
	const prevId = searchParams.get('prev_id');
	const params = new URLSearchParams(searchParams);
	const queryString = params.toString();

	const url = security_change
		? `${AUDIT_LOG_LINKS.GET_AUDIT_LOGS_SECURITY}?${queryString}`
		: `${AUDIT_LOG_LINKS.GET_AUDIT_LOGS}?${queryString}`;
	const fetchResult = useKbFetch<IAuditLog[]>({
		url
	});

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

	// using next_id and prev_id to handle pagination
	const totalDocs = fetchResult?.data?.length || 0;
	// Keep loading state true while adjusting pagination to avoid brief empty state
	const isLoading = Boolean(fetchResult.isLoading || isSyncingPagination);

	return {
		...fetchResult,
		isLoading,
		handleNextPage,
		handlePrevPage,
		canGoNext,
		canGoPrev,
		resetPagination,
		totalDocs
	};
};
