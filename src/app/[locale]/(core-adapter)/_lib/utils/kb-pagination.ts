import {useSearchParams, useRouter} from 'next/navigation';

/**
 * Creates a mock search params object that returns null for any key.
 * Used when pagination should not reflect in the URL.
 */
export const getKbPaginationMockSearchParams = (): ReturnType<typeof useSearchParams> => {
	return {
		get: (_key: string) => null
	} as unknown as ReturnType<typeof useSearchParams>;
};

/**
 * Creates a mock router object that intercepts the push method.
 * Extracts the page number from the URL and triggers a callback.
 */
export const getKbPaginationMockRouter = ({
	onPageChange,
	customPageKey
}: {
	onPageChange?: (page: number) => void;
	customPageKey?: string;
}): ReturnType<typeof useRouter> => {
	return {
		push: (url: string) => {
			const queryPart = url.split('?')[1];
			if (queryPart && onPageChange) {
				const urlParams = new URLSearchParams(queryPart);
				const pageKey = customPageKey || 'page';
				const newPage = urlParams.get(pageKey);
				if (newPage) onPageChange(Number(newPage));
			}
		}
	} as unknown as ReturnType<typeof useRouter>;
};
