import React, {useCallback} from 'react';
import {KbDrawerFilterWrapper as KbDrawerFilterWrapperCore} from '@bloovo/web-core/ui';
import {getSessionStorage, removeSessionStorage} from '@bloovo/web-core/utils';
import {usePathname, useRouter, useSearchParams} from 'next/navigation';
import {revalidateByBaseApiKeys, SWRConfig} from '@core-adapter/_lib/utils/swr';
import {getDefaultFilterButtonSchema} from './utils/kb-drawer-filter.schema';
import {IKbDrawerFilterWrapperProps} from './models/kb-drawer-filter-wrapper.interface';

/**
 * KbDrawerFilterWrapper component renders a KbDrawerFilterWrapper with primary filters.
 * It allows for custom filter schemas and handles search parameter changes.
 * When filter fields define filterConfig.revalidateApiKey, applies hasPendingRevalidation
 * logic (set by kb-fetch on DELETE) to revalidate list data after filter submit.
 *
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
	buttonSchema
}: IKbDrawerFilterWrapperProps): React.ReactElement => {
	const onRevalidateKeysAfterFilterSubmit = useCallback(async (keys: string[]) => {
		const hasPendingRevalidation = getSessionStorage({
			name: 'hasPendingRevalidation'
		}) as string | null;
		if (hasPendingRevalidation === 'true' && keys.length > 0) {
			await revalidateByBaseApiKeys({
				keysToRevalidate: keys,
				forceOptions: true
			});
			removeSessionStorage({name: 'hasPendingRevalidation'});
		}
	}, []);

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
			onRevalidateKeysAfterFilterSubmit={onRevalidateKeysAfterFilterSubmit}
		/>
	);
};
