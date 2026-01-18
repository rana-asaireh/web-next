import {useMemo} from 'react';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {AGENCY_APIS} from '@agency/_lib/constants/apis';
import {IAgencyList, IUseAgencyListReturn, IAgencySource} from '@agency/_lib/models/agency.interface';
import {transformAggregationToOptions} from '@agency/_lib/utils/agency';
import {normalizeInfiniteDataResponse} from '@bloovo/web-core/utils';
import {IAggregationBucket} from '@bloovo/web-core/ui';

/**
 * Hook for fetching and managing agency list data.
 *
 * @param {object} options - The hook's configuration options.
 * @param {string} [options.queryString] - The query string for filtering and pagination.
 * @returns {IUseAgencyListReturn} Object containing agency list data.
 */
const useAgencyList = ({queryString}: {queryString?: string}): IUseAgencyListReturn => {
	const {data, isLoading} = useKbFetch<IAgencyList>({
		url: AGENCY_APIS.SEARCH({queryString})
	});

	// Format Elasticsearch response to IElasticResponse-compatible structure
	const agencyList = normalizeInfiniteDataResponse<IAgencySource>(data) as IAgencyList | undefined;

	// Transform aggregations to dropdown options
	const countryOptions = useMemo(
		() =>
			transformAggregationToOptions(
				agencyList?.aggregations?.country as {buckets?: IAggregationBucket[]} | undefined
			),
		[agencyList?.aggregations?.country]
	);

	const cityOptions = useMemo(
		() =>
			transformAggregationToOptions(
				agencyList?.aggregations?.city as {buckets?: IAggregationBucket[]} | undefined
			),
		[agencyList?.aggregations?.city]
	);

	return {
		agencyList,
		isLoading,
		countryOptions,
		cityOptions
	};
};

export default useAgencyList;
