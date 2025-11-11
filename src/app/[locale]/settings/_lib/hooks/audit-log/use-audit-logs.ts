import {useCallback, useState, useEffect, useMemo, useRef} from 'react';
import {useRouter, useSearchParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {
	IAuditLog,
	IUseAuditLogsWithPagination
} from '@settings/_lib/models/audit-log.interface';
import {AUDIT_LOG_API_LINKS} from '@settings/_lib/constants/api';

/**
 * React hook to fetch and paginate audit logs using cursor-like params `next_id` and `prev_id`.
 * It keeps URL search params in sync with the current page and guards against empty states
 * by self-correcting pagination when reaching list boundaries.
 *
 * @returns IUseAuditLogsWithPagination
 * - data, isLoading, error (from useKbFetch)
 * - canGoNext, canGoPrev: navigation availability flags
 * - handleNextPage, handlePrevPage: page navigation handlers
 * - totalDocs: number of records in the current page
 */
export const useAuditLogs = ({
	isSecureAuditChanges
}: {
	isSecureAuditChanges: boolean;
}): IUseAuditLogsWithPagination => {
	const router = useRouter();
	const searchParams = useSearchParams();
	const [isSyncingPagination, setIsSyncingPagination] = useState(false);
	const lastPageIdsRef = useRef<string | null>(null);
	const nextId = searchParams.get('next_id');
	const prevId = searchParams.get('prev_id');
	const params = useMemo(
		() => new URLSearchParams(searchParams),
		[searchParams]
	);
	const queryString = params.toString();

	const url = isSecureAuditChanges
		? `${AUDIT_LOG_API_LINKS.GET_AUDIT_LOGS_SECURITY}?${queryString}`
		: `${AUDIT_LOG_API_LINKS.GET_AUDIT_LOGS}?${queryString}`;

	const {data, error, isLoading} = useKbFetch<IAuditLog[]>({
		url: url
	});
	const hasData = Boolean(data?.length);
	const currentAuditLogListId = data?.[data?.length - 1]?._id || null;

	/**
	 * Keeps pagination UI and URL params consistent with the fetched page data.
	 * If a page becomes empty due to boundary navigation, it auto-corrects by
	 * removing cursor params or navigating back to a valid page.
	 */
	const syncPaginationWithData = useCallback(() => {
		if (prevId) {
			// Going back hit empty page - reset to first page
			params.delete('next_id');
			params.delete('prev_id');
			router.push(`?${params.toString()}`);
		} else if (nextId) {
			// Going forward hit empty page - mark end and go back
			router.back();
		} else {
			// First page and empty data: nothing to sync; stop the loading state
			setIsSyncingPagination(false);
		}
	}, [prevId, nextId, router, params]);

	const processCurrentPageData = useCallback(() => {
		if (!data) return;

		if (hasData) {
			const currentAuditLogListId = data[data?.length - 1]?._id;
			lastPageIdsRef.current = currentAuditLogListId;
			setIsSyncingPagination(false);

			return;
		}
		setIsSyncingPagination(true);
		syncPaginationWithData();
	}, [data, hasData, syncPaginationWithData]);

	useEffect(() => {
		processCurrentPageData();
	}, [processCurrentPageData]);

	useEffect(() => {
		lastPageIdsRef.current = data?.[data?.length - 1]?._id || null;
	}, [data]);

	/**
	 * Navigate to the next page by setting `next_id` to the last item id
	 * and clearing `prev_id`.
	 */
	const handleNextPage = useCallback(() => {
		if (data && data.length > 0) {
			const lastItem = data[data.length - 1];
			const params = new URLSearchParams(searchParams);
			params.set('next_id', lastItem._id);
			params.delete('prev_id');
			router.push(`?${params.toString()}`);
		}
	}, [data, searchParams, router]);

	/**
	 * Navigate to the previous page by setting `prev_id` to the first item id
	 * and clearing `next_id`.
	 */
	const handlePrevPage = useCallback(() => {
		if (data && data.length > 0) {
			const firstItem = data[0];
			const params = new URLSearchParams(searchParams);
			params.set('prev_id', firstItem._id);
			params.delete('next_id');
			router.push(`?${params.toString()}`);
		}
	}, [data, searchParams, router]);

	const canGoNext =
		(lastPageIdsRef.current !== currentAuditLogListId &&
			currentAuditLogListId !== null) ||
		!nextId;

	return {
		data,
		error,
		isLoading: isLoading || isSyncingPagination,
		handleNextPage,
		handlePrevPage,
		canGoNext: canGoNext,
		canGoPrev: Boolean(nextId || prevId) && hasData,
		totalDocs: data?.length || 0
	};
};
