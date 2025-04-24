import {useState, useEffect} from 'react';
import {useRouter, useSearchParams} from 'next/navigation';

export const usePagination = ({
	page,
	pages,
	queryString
}: {
	page: number;
	pages: number;
	queryString: string;
}): {
	currentPage: number;
	handlePageChange: ({page}: {page: number}) => void;
} => {
	const [urlPage, setUrlPage] = useState<number | null>(null);
	const router = useRouter();
	const searchParams = useSearchParams();

	useEffect(() => {
		const pageFromUrl = searchParams.get('page');
		setUrlPage(pageFromUrl ? Number(pageFromUrl) : 1);
	}, [queryString]);

	useEffect(() => {
		const newPage = page > pages ? pages || 1 : page || 1;
		handlePageChange({page: newPage});
	}, [pages]);

	const reflectPageIntoUrl = ({
		queryString,
		page = 1
	}: {
		queryString: string;
		page: number;
	}): string => {
		const urlParams = new URLSearchParams(queryString);
		urlParams.set('page', String(page));

		return urlParams.toString();
	};

	const handlePageChange = ({page}: {page: number}) => {
		if (page == currentPage) return;
		const newQueryString = reflectPageIntoUrl({queryString, page});
		router.push(`?${newQueryString}`);
	};

	const currentPage = urlPage !== null ? urlPage : page;

	return {
		currentPage,
		handlePageChange
	};
};
