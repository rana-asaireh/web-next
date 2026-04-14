import {ReadonlyURLSearchParams} from 'next/navigation';

export const clearParamsFromSearchParams = ({
	searchParams,
	keysToClear
}: {
	searchParams: URLSearchParams;
	keysToClear: string[];
}): ReadonlyURLSearchParams => {
	const params = new URLSearchParams(searchParams);
	keysToClear.forEach((key) => params.delete(key));

	return params as ReadonlyURLSearchParams;
};
