import React from 'react';
import {
	InputSchema,
	IResetConfig,
	ITopSearchPrimaryConfigs,
	TopSearchPrimaryInput
} from '@bloovo/web-core/ui';
import {usePathname, useSearchParams, useRouter} from 'next/navigation';

/**
 * KbKbTopSearchPrimaryInputWrapper component renders a TopSearchPrimaryInput with reset functionality.
 * It allows for custom schemas and handles search parameter changes.
 * @param {object} props - The component's props.
 * @param {IResetConfig} [props.resetConfig={canReset: true, resetAdvanceFilter: true}] - Configuration for the reset functionality.
 * @param {ITopSearchPrimaryConfigs} [props.generalConfigs={largeScreenInputWidth: '300px'}] - General configurations for the search input.
 * @param {InputSchema[]} [props.schema] - Optional custom schema for the input fields.
 * @param {() => void} [props.onChange] - Optional callback function triggered when the search is submitted.
 * @param {string} props.pathname - The current pathname for redirection.
 * @param {ReadonlyURLSearchParams} props.searchParams - The current search parameters.
 * @param {AppRouterInstance} props.router - The Next.js router instance for navigation.
 * @return {React.ReactElement} The rendered component.
 * @example
 * <KbTopSearchPrimaryInput
 * resetConfig={{ canReset: true, resetAdvanceFilter: true }}
 * schema={myInputSchema}
 * onChange={() => console.log('Search submitted')}
 * />
 */

export const KbTopSearchPrimaryInput = ({
	resetConfig = {canReset: true, resetAdvanceFilter: true},
	schema,
	generalConfigs,
	onChange
}: {
	resetConfig?: IResetConfig;
	schema?: InputSchema[];
	generalConfigs?: ITopSearchPrimaryConfigs;
	onChange?: () => void;
}): React.ReactElement => {
	return (
		<TopSearchPrimaryInput
			resetConfig={resetConfig}
			schema={schema}
			generalConfigs={generalConfigs}
			onChange={onChange}
			pathname={usePathname()}
			searchParams={useSearchParams()}
			router={useRouter()}
		/>
	);
};
