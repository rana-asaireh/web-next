'use client';

import JbPaginationNumbers from '@/core/ui/components/jb-pagination/jb-pagination-numbers';
import {usePagination} from './hooks/use-pagination';

const JbPagination = ({
	page,
	pages,
	queryString
}: {
	page: number;
	pages: number;
	queryString: string;
}): React.ReactNode => {
	const {currentPage, handlePageChange} = usePagination({
		page,
		pages,
		queryString
	});

	return (
		<JbPaginationNumbers
			value={currentPage}
			total={pages}
			onChange={handlePageChange}
		/>
	);
};

export default JbPagination;
