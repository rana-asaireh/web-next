import React from 'react';
import {KbDrawerFilterWrapper as KbDrawerFilterWrapperCore} from '@bloovo/web-core/ui';
import {usePathname, useRouter, useSearchParams} from 'next/navigation';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {getDefaultFilterButtonSchema} from './utils/kb-drawer-filter.schema';
import {IKbDrawerFilterWrapperProps} from './models/kb-drawer-filter-wrapper.interface';

/**
 * KbDrawerFilterWrapper component renders a KbDrawerFilterWrapper with primary filters.
 * It allows for custom filter schemas and handles search parameter changes.
 * @param {object} props - The component's props.
 * @param {InputSchema[]} props.filterSchema - The schema for the primary filters.
 * @param {string} props.apiLink - The API link to fetch data.
 * @param {Record<string, string | string[]>} props.searchParamsUrl - The search parameters from the URL.
 * @param {IKbButton} [props.buttonSchema] - Optional schema to customize the filter button.
 * @return {React.ReactElement} The rendered component.
 * @example
 * <KbDrawerFilterWrapper
 *   filterSchema={myFilterSchema}
 *   apiLink="/api/filters"
 *   searchParamsUrl={{}}
 * />
 */

export const KbDrawerFilterWrapper = ({
	filterSchema,
	apiLink,
	searchParamsUrl,
	buttonSchema,
	updateOnSubmit,
	showResetButton
}: IKbDrawerFilterWrapperProps): React.ReactElement => {
	return (
		<KbDrawerFilterWrapperCore
			apiLink={apiLink}
			filterSchema={filterSchema}
			searchParamsUrl={searchParamsUrl}
			searchParams={useSearchParams()}
			pathname={usePathname()}
			router={useRouter()}
			SWRConfig={SWRConfig}
			buttonSchema={{...getDefaultFilterButtonSchema(), ...buttonSchema}}
			updateOnSubmit={updateOnSubmit}
			showResetButton={showResetButton}
		/>
	);
};
