'use client';

import {Box, Flex, Grid, GridCol, Stack} from '@mantine/core';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {
	IDropdownLookups,
	IDropdownLookupListWrapper
} from '@settings/_lib/models/lookup-interface';
import DefaultSettingsListHeader from './default-settings-list-header';
import {
	KbListSecondaryCardLoading,
	KbListSecondaryCard,
	KbNoResultWrapper
} from '@bloovo/web-core/ui';
import {convertSearchParamsToQueryString} from '@bloovo/web-core/utils';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {KbPagination} from '@core-adapter/_lib/components/kb-pagination/kb-pagination';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';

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
	const {data, isLoading} = useKbFetch<IDropdownLookups>({
		url: `${apiLink}${queryString}`
	});
	const dataList = data?.docs;
	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();

	return (
		<Stack>
			<DefaultSettingsListHeader
				t={t}
				onClickAddButton={onClickAddButton}
				revalidateApiKey={apiLink}
				requiredPermissions={requiredPermissions?.add}
			/>
			{isLoading && <KbListSecondaryCardLoading />}
			{dataList && dataList?.length > 0 && (
				<Grid gutter="sm">
					{dataList?.map((item) => (
						<GridCol span={{sm: 6, lg: 4}} key={item._id}>
							<KbListSecondaryCard
								item={item}
								icon={icon}
								requiredPermissions={requiredPermissions}
								t={t}
								onClickEditButton={onClickEditButton}
								onClickDeleteButton={onClickDeleteButton}
								allowedUserTypes={[
									USER_TYPE.EMPLOYER,
									USER_TYPE.ADMIN
								]}
								hasPermission={hasPermission}
								isAllowedUserTypeToPerformAction={
									isAllowedUserTypeToPerformAction
								}
							/>
						</GridCol>
					))}
				</Grid>
			)}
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
