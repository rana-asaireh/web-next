import React from 'react';
import {KbPagination as KbPaginationCore} from '@bloovo/web-core/ui';
import {useSearchParams, useRouter} from 'next/navigation';
import {getKbPaginationMockSearchParams, getKbPaginationMockRouter} from '@core-adapter/_lib/utils/kb-pagination';

/**
 * Renders a pagination component.
 *
 * @param props - The component's props.
 * @param props.page - The current active page number.
 * @param props.pages - The total number of pages.
 * @param props.queryString - The base query string to append page numbers to.
 * @param props.customPageKey - The key for the current page that will depends on in the query string instead of default page key in the url.
 * @returns A React node representing the pagination UI.
 *
 * @example
 * <KbPagination page={1} pages={10} queryString="?category=books" />
 */

export const KbPagination = ({
	page,
	pages,
	queryString,
	customPageKey,
	keysToRevalidate,
	onPageChange
}: {
	page: number;
	pages: number;
	queryString?: string;
	customPageKey?: string;
	keysToRevalidate?: string[];
	onPageChange?: (page: number) => void;
}): React.ReactElement => {
	const currentSearchParams = useSearchParams();
	const currentRouter = useRouter();

	return (
		<KbPaginationCore
			page={page}
			pages={pages}
			queryString={queryString ?? ''}
			customPageKey={customPageKey}
			searchParams={onPageChange ? getKbPaginationMockSearchParams() : currentSearchParams}
			router={onPageChange ? getKbPaginationMockRouter({onPageChange, customPageKey}) : currentRouter}
			keysToRevalidate={keysToRevalidate}
		/>
	);
};
