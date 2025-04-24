'use client';

import {Box, Flex, Grid, GridCol, Stack} from '@mantine/core';
import useJbFetch from '@/core/hooks/use-jb-fetch';
import JbNoResultWrapper from '@/core/ui/components/jb-no-result-found/jb-no-result-wrapper';
import JbPagination from '@/core/ui/components/jb-pagination/jb-pagination';
import {convertSearchParamsToQueryString} from '@/core/utils/general';
import {
	IDropdownLookups,
	IDropdownLookupListWrapper
} from '@settings/_lib/models/lookup-interface';
import JbListSecondaryCardLoading from '@/core/ui/components/jb-list-secondary-card-loading/jb-list-secondary-card-loading';
import JbListSecondaryCard from '@/core/ui/components/jb-list-secondary-card/jb-list-secondary-card';
import DefaultSettingsListHeader from './default-settings-list-header';

const DefaultSettingsListWrapper = ({
	searchParams,
	apiLink,
	icon,
	requiredPermissions,
	t,
	onClickAddButton,
	onClickEditButton,
	onClickDeleteButton
}: IDropdownLookupListWrapper): React.ReactNode => {
	const queryString = convertSearchParamsToQueryString({
		searchParams
	});
	const {data, isLoading} = useJbFetch<IDropdownLookups>({
		url: `${apiLink}${queryString}`
	});
	const dataList = data?.docs;

	return (
		<Stack>
			<DefaultSettingsListHeader
				t={t}
				onClickAddButton={onClickAddButton}
				revalidateApiKey={apiLink}
				requiredPermissions={requiredPermissions?.add}
			/>
			{isLoading && <JbListSecondaryCardLoading />}
			{dataList && dataList?.length > 0 && (
				<Grid gutter="sm">
					{dataList?.map((item) => (
						<GridCol span={{sm: 6, lg: 4}} key={item._id}>
							<JbListSecondaryCard
								item={item}
								icon={icon}
								requiredPermissions={requiredPermissions}
								t={t}
								onClickEditButton={onClickEditButton}
								onClickDeleteButton={onClickDeleteButton}
							/>
						</GridCol>
					))}
				</Grid>
			)}
			{!isLoading && !dataList?.length && (
				<Box h={{xs: '70vh'}}>
					<JbNoResultWrapper />
				</Box>
			)}
			{!!data?.pages && (
				<Flex justify="flex-end" mt="lg">
					<JbPagination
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
