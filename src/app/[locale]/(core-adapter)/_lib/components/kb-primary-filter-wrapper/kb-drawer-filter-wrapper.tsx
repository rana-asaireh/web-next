import React from 'react';
import {
	IKbButton,
	IKbPrimaryFiltersSchema,
	KbDrawerFilterWrapper as KbDrawerFilterWrapperCore
} from '@bloovo/web-core/ui';
import {usePathname, useRouter, useSearchParams} from 'next/navigation';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {getDefaultFilterButtonSchema} from './utils/kb-drawer-filter.schema';

/**
 * KbDrawerFilterWrapper component renders a KbDrawerFilterWrapper with primary filters.
 * It allows for custom filter schemas and handles search parameter changes.
 * @param {object} props - The component's props.
 * @param {IKbPrimaryFiltersSchema[]} props.filterSchema - The schema for the primary filters.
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
	buttonSchema
}: {
	filterSchema: IKbPrimaryFiltersSchema[];
	apiLink: string;
	searchParamsUrl: Record<string, string | string[]>;
	buttonSchema?: IKbButton;
}): React.ReactElement => {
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
		/>
	);
};
