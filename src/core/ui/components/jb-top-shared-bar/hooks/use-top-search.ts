import {usePathname, useRouter, useSearchParams} from 'next/navigation';
import {useEffect} from 'react';
import {FieldValues, UseFormSetValue} from 'react-hook-form';

const useTopSearch = ({
	setValue,
	resetAdvanceFilter = true,
	keepQueryParams = ['search']
}: {
	setValue: UseFormSetValue<FieldValues>;
	resetAdvanceFilter?: boolean;
	keepQueryParams?: string[]; // query params to preserve when resetting
}): {
	handleSearchUrlQuery: ({data}: {data: FieldValues}) => void;
} => {
	const router = useRouter();
	const pathname = usePathname();
	const searchParams = useSearchParams();

	useEffect(() => {
		const searchValue = searchParams.get('search');
		if (searchValue) {
			setValue('search', searchValue);
		} else {
			setValue('search', '');
		}
	}, [searchParams]);

	const handleSearchUrlQuery = ({data}: {data: FieldValues}): void => {
		// Create a copy of the existing search params
		const existingParams = new URLSearchParams(searchParams);

		// Create a copy of the data object to modify it
		const queryData = {...data};

		// Check if 'search' is an empty string or undefined, and if so, remove it from the queryData
		if (!queryData.search) {
			existingParams.delete('search');
		} else {
			existingParams.set('search', queryData.search);
			existingParams.delete('page');
		}

		// Remove any parameter not in `keepQueryParams`
		if (resetAdvanceFilter) {
			Array.from(existingParams.keys()).forEach((param) => {
				if (!keepQueryParams.includes(param)) {
					existingParams.delete(param);
				}
			});
		}

		const query = existingParams.toString();
		router.push(`${pathname}?${query}`);
	};

	return {handleSearchUrlQuery};
};

export default useTopSearch;
