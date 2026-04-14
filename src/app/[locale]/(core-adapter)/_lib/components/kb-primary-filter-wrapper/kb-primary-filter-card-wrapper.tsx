import React from 'react';
import {InputSchema, PrimaryFilterCardWrapper} from '@bloovo/web-core/ui';
import {usePathname, useRouter, useSearchParams} from 'next/navigation';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';

/**
 * PrimaryFilterWrapper Component
 *
 * This component is a server-side wrapper for the `KbPrimaryFilter` component.
 * It handles fetching data based on the provided search parameters and filter schema,
 * and passes the data to `KbPrimaryFilter` for rendering.
 *
 * @param {IPrimaryFilterWrapper} props - The props for the component.
 * @param {URLSearchParams} props.searchParams - The search parameters used to generate the query string for the API request.
 * @param {Array} props.filterSchema - The schema defining the filter structure to be used in `KbPrimaryFilter`.
 * @param {string} props.apiLink - The base API link to which the query string is appended for data fetching.
 * @param {boolean} props.updateOnSubmit - A flag indicating whether the filter should update on form submission.
 *
 * @returns {React.ReactNode} A React element that renders the `KbPrimaryFilter` component with the fetched data.
 */

export const KbPrimaryFilterCardWrapper = ({
	filterSchema,
	apiLink,
	searchParamsUrl,
	updateOnSubmit
}: {
	filterSchema: InputSchema[];
	apiLink: string;
	searchParamsUrl: Record<string, string | string[]>;
	updateOnSubmit?: boolean;
}): React.ReactElement => {
	return (
		<PrimaryFilterCardWrapper
			apiLink={apiLink}
			filterSchema={filterSchema}
			searchParamsUrl={searchParamsUrl}
			searchParams={useSearchParams()}
			updateOnSubmit={updateOnSubmit}
			pathname={usePathname()}
			router={useRouter()}
			withOptionsCountLimit={false}
			SWRConfig={SWRConfig}
		/>
	);
};
