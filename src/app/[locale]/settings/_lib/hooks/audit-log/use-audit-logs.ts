import {useCallback, useState, useEffect, useRef} from 'react';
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
	const [hasReachedEnd, setHasReachedEnd] = useState(false);
	const lastPageIdsRef = useRef<string[] | null>(null);

	const nextId = searchParams.get('next_id');
	const prevId = searchParams.get('prev_id');
	const params = new URLSearchParams(searchParams);
	const queryString = params.toString();

	const url = isSecureAuditChanges
		? `${AUDIT_LOG_API_LINKS.GET_AUDIT_LOGS_SECURITY}?${queryString}`
		: `${AUDIT_LOG_API_LINKS.GET_AUDIT_LOGS}?${queryString}`;

	const {data, error, isLoading} = useKbFetch<IAuditLog[]>({
		url: url
	});

	const hasData = Boolean(data?.length);

	const isCurrentPageSameAsPreviousPage = ({
		prevAuditLogListIds,
		currentAuditLogListIds
	}: {
		prevAuditLogListIds: string[];
		currentAuditLogListIds: string[];
	}) => {
		return (
			Array.isArray(prevAuditLogListIds) &&
			prevAuditLogListIds.length === currentAuditLogListIds.length &&
			prevAuditLogListIds.every(
				(id, index) => id === currentAuditLogListIds[index]
			)
		);
	};

	const processCurrentPageData = () => {
		if (!data) return;

		if (hasData) {
			const currentAuditLogListIds = data.map((item) => item._id);
			const prevAuditLogListIds = lastPageIdsRef.current;
			const isSameAsPrevious = isCurrentPageSameAsPreviousPage({
				prevAuditLogListIds: prevAuditLogListIds || [],
				currentAuditLogListIds
			});
			// If moving forward give us  the same data, this means we reach the end
			setHasReachedEnd(Boolean(nextId) && isSameAsPrevious);
			lastPageIdsRef.current = currentAuditLogListIds;
			setIsSyncingPagination(false);

			return;
		}
		// Empty page detected
		setIsSyncingPagination(true);
		syncPaginationWithData();
	};

	useEffect(() => {
		processCurrentPageData();
	}, [data, nextId, prevId, searchParams, router, hasData]);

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
			setHasReachedEnd(true);
			router.back();
		}
	}, [data, nextId, prevId, searchParams, router]);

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

	return {
		data,
		error,
		isLoading: isLoading || isSyncingPagination,
		handleNextPage,
		handlePrevPage,
		canGoNext: !hasReachedEnd && hasData,
		canGoPrev: Boolean(nextId || prevId) && hasData,
		totalDocs: data?.length || 0
	};
};
