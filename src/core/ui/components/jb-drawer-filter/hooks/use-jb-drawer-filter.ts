import {useSearchParams} from 'next/navigation';
import {getMatchingQueryParamsCount} from '@core/utils/get-matching-query-params-count';
import {IJbPrimaryFiltersSchema} from '@core/ui/components/jb-primary-filter/models/jb-primary-filter.interface';

export const useJbDrawerFilter = ({
	filterSchema
}: {
	filterSchema: IJbPrimaryFiltersSchema[];
}): {
	filterCounter: number;
} => {
	const searchParams = useSearchParams();
	const searchParamsUrl = Object.fromEntries(searchParams.entries());

	return {
		filterCounter: getMatchingQueryParamsCount({
			filterSchema,
			searchParamsUrl
		})
	};
};
