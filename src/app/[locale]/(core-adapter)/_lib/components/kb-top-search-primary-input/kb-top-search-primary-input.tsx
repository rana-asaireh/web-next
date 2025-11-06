import React from 'react';
import {
	InputSchema,
	IResetConfig,
	ITopSearchPrimaryConfigs,
	TopSearchPrimaryInput
} from '@bloovo/web-core/ui';
import {usePathname, useSearchParams, useRouter} from 'next/navigation';
import {mutate} from 'swr';

/**
 * KbKbTopSearchPrimaryInputWrapper component renders a TopSearchPrimaryInput with reset functionality.
 * It allows for custom schemas and handles search parameter changes.
 * @param {object} props - The component's props.
 * @param {IResetConfig} [props.resetConfig={canReset: true, resetAdvanceFilter: true}] - Configuration for the reset functionality.
 * @param {ITopSearchPrimaryConfigs} [props.customConfigs={customSearchKey: 'search'}] - Custom configurations for the search input.
 * @param {InputSchema[]} [props.schema] - Optional custom schema for the input fields.
 * @param {() => void} [props.onChange] - Optional callback function triggered when the search is submitted.
 * @param {string} props.pathname - The current pathname for redirection.
 * @param {ReadonlyURLSearchParams} props.searchParams - The current search parameters.
 * @param {AppRouterInstance} props.router - The Next.js router instance for navigation.
 * @param customConfigs - Optional custom configurations for the TopSearchPrimaryInput component.
 * @return {React.ReactElement} The rendered component.
 * @example
 * <KbTopSearchPrimaryInput
 * resetConfig={{ canReset: true, resetAdvanceFilter: true }}
 * schema={myInputSchema}
 * customConfigs={{ customSearchKey: 'query' }}
 * onChange={() => console.log('Search submitted')}
 * />
 */

export const KbTopSearchPrimaryInput = ({
	resetConfig = {canReset: true, resetAdvanceFilter: true},
	schema,
	onChange,
	customConfigs
}: {
	resetConfig?: IResetConfig;
	schema?: InputSchema[];
	onChange?: () => void;
	customConfigs?: ITopSearchPrimaryConfigs;
}): React.ReactElement => {
	return (
		<TopSearchPrimaryInput
			resetConfig={resetConfig}
			schema={schema}
			onChange={onChange}
			pathname={usePathname()}
			searchParams={useSearchParams()}
			router={useRouter()}
			customConfigs={{...customConfigs, customButtonSize: 'lg'}}
			mutate={mutate}
		/>
	);
};
