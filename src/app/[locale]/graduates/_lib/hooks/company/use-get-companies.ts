import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {COMPANY_APIS} from '@graduates/_lib/constants/apis';
import {ICompanyListResponse, IUseGetCompaniesReturn} from '@graduates/_lib/models/company.interface';

/**
 * Hook to fetch companies from the API.
 * @param {object} params - Hook parameters.
 * @param {string} [params.queryString] - The query string for filtering and pagination.
 * @returns {IUseGetCompaniesReturn} Response from useKbFetch including data, isLoading, etc.
 */

//TODO: to be removed on api integration
const useGetCompanies = ({queryString}: {queryString?: string} = {}): IUseGetCompaniesReturn => {
	const url = COMPANY_APIS.SEARCH({queryString});

	return useKbFetch<ICompanyListResponse>({
		url
	});
};

export default useGetCompanies;
