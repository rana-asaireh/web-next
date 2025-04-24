'use client';

import JbPrimaryFilter from '@/core/ui/components/jb-primary-filter/jb-primary-filter';
import {convertSearchParamsToQueryString} from '@/core/utils/general';
import {IPrimaryFilterWrapper} from '@/core/ui/components/jb-primary-filter/models/jb-primary-filter.interface';
import {PrimaryFilterListType} from './models/jb-primary-filter.type';
import useJbFetch from '@/core/hooks/use-jb-fetch';
import useGlobalStateQueryParams from '@core/hooks/use-global-state-query-params';

/**
 * PrimaryFilterWrapper Component
 *
 * This component is a server-side wrapper for the `JbPrimaryFilter` component.
 * It handles fetching data based on the provided search parameters and filter schema,
 * and passes the data to `JbPrimaryFilter` for rendering.
 *
 * @param {IPrimaryFilterWrapper} props - The props for the component.
 * @param {URLSearchParams} props.searchParams - The search parameters used to generate the query string for the API request.
 * @param {Array} props.filterSchema - The schema defining the filter structure to be used in `JbPrimaryFilter`.
 * @param {string} props.apiLink - The base API link to which the query string is appended for data fetching.
 *
 * @returns {React.ReactNode} A React element that renders the `JbPrimaryFilter` component with the fetched data.
 */

const PrimaryFilterWrapper = ({
	searchParams,
	filterSchema,
	apiLink,
	updateOnSubmit
}: IPrimaryFilterWrapper): React.ReactNode => {
	const queryString = convertSearchParamsToQueryString({searchParams});
	const {data} = useJbFetch<PrimaryFilterListType>({
		url: `${apiLink}${queryString}`
	});
	useGlobalStateQueryParams();

	return (
		<JbPrimaryFilter
			filtersSchema={[...filterSchema]}
			searchData={{...(data as PrimaryFilterListType)}}
			updateOnSubmit={updateOnSubmit}
		/>
	);
};

export default PrimaryFilterWrapper;
