import {useMemo} from 'react';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {AGENCY_APIS} from '../constants/apis';
import {IAgencyList, IUseAgencyListReturn, IAgencySource} from '../models/agency.interface';
import {IAggregationBucket, IElasticSearchResponse} from '@core-adapter/_lib/models/elastic-search.interface';
import {formatElasticResponse} from '@core-adapter/_lib/utils/elastic-search';
import {transformAggregationToOptions} from '../utils/agency.utils';

/**
 * Hook for fetching and managing agency list data.
 *
 * @param {object} options - The hook's configuration options.
 * @param {string} [options.queryString] - The query string for filtering and pagination.
 * @returns {IUseAgencyListReturn} Object containing agency list data.
 */
const useAgencyList = ({queryString}: {queryString?: string}): IUseAgencyListReturn => {
	const {data, isLoading} = useKbFetch<IElasticSearchResponse<IAgencySource>>({
		url: AGENCY_APIS.SEARCH({queryString})
	});

	// Format Elasticsearch response to IElasticResponse-compatible structure
	const agencyList = formatElasticResponse<IAgencySource>({
		response: data
	}) as IAgencyList | undefined;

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
