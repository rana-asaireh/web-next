'use client';

import {Box, Flex, Stack} from '@mantine/core';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {
	IDropdownLookups,
	IDropdownLookupListWrapper
} from '@settings/_lib/models/lookups.interface';
import DefaultSettingsListHeader from './default-settings-list-header';
import {
	KbListSecondaryCardLoading,
	KbNoResultWrapper
} from '@bloovo/web-core/ui';
import {convertSearchParamsToQueryString} from '@bloovo/web-core/utils';
import {KbPagination} from '@core-adapter/_lib/components/kb-pagination/kb-pagination';

const DefaultSettingsListWrapper = ({
	searchParams,
	apiLink,
	requiredPermissions,
	t,
	onClickAddButton
}: IDropdownLookupListWrapper): React.ReactNode => {
	const queryString = convertSearchParamsToQueryString({
		searchParams
	});
	const {data, isLoading} = useKbFetch<IDropdownLookups>({
		url: `${apiLink}${queryString}`
	});
	const dataList = data?.docs;

	return (
		<Stack>
			<DefaultSettingsListHeader
				t={t}
				onClickAddButton={onClickAddButton}
				revalidateApiKey={apiLink as string}
				requiredPermissions={requiredPermissions?.add}
			/>
			{isLoading && <KbListSecondaryCardLoading />}
			{!isLoading && !dataList?.length && (
				<Box h={{xs: '70vh'}}>
					<KbNoResultWrapper />
				</Box>
			)}
			{!!data?.pages && (
				<Flex justify="flex-end" mt="lg">
					<KbPagination
						page={data?.page}
						pages={data?.pages}
						queryString={queryString}
					/>
				</Flex>
			)}
		</Stack>
	);
};

export default DefaultSettingsListWrapper;
