import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {AGENCY_APIS} from '@agency/_lib/constants/apis';
import {IAgencyList, IUseAgencyListReturn} from '@agency/_lib/models/agency.interface';

/**
 * Hook for fetching and managing agency list data.
 *
 * @param {object} options - The hook's configuration options.
 * @param {string} [options.queryString] - The query string for filtering and pagination.
 * @returns {IUseAgencyListReturn} Object containing agency list data.
 */
const useAgencyList = ({queryString}: {queryString?: string}): IUseAgencyListReturn => {
	const {data: agencyList, isLoading} = useKbFetch<IAgencyList>({
		url: AGENCY_APIS.SEARCH({queryString})
	});

	return {
		agencyList,
		isLoading
	};
};

export default useAgencyList;
