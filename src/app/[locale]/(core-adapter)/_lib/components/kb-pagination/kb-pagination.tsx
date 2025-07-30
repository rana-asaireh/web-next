import React from 'react';
import {KbPagination as KbPaginationCore} from '@bloovo/web-core/ui';
import {useSearchParams, useRouter} from 'next/navigation';

/**
 * Renders a pagination component.
 *
 * @param props - The component's props.
 * @param props.page - The current active page number.
 * @param props.pages - The total number of pages.
 * @param props.queryString - The base query string to append page numbers to.
 * @returns A React node representing the pagination UI.
 *
 * @example
 * <KbPagination page={1} pages={10} queryString="?category=books" />
 */

export const KbPagination = ({
	page,
	pages,
	queryString
}: {
	page: number;
	pages: number;
	queryString: string;
}): React.ReactElement => {
	return (
		<KbPaginationCore
			page={page}
			pages={pages}
			queryString={queryString}
			searchParams={useSearchParams()}
			router={useRouter()}
		/>
	);
};
