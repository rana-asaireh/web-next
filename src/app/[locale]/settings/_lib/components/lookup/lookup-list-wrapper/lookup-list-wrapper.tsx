'use client';

import {Box, Flex, Grid, GridCol, Stack} from '@mantine/core';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import LookupListHeader from '../lookup-list-header/lookup-list-header';
import {
	IDropdownLookups,
	IDropdownLookupListWrapper
} from '@settings/_lib/models/lookup-interface';
import {
	KbListSecondaryCardLoading,
	KbListSecondaryCard,
	KbNoResultWrapper
} from '@bloovo/web-core/ui';
import {convertSearchParamsToQueryString} from '@bloovo/web-core/utils';
import {KbPagination} from '@core-adapter/_lib/components/kb-pagination/kb-pagination';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';

const LookupListWrapper = ({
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
	const lookupDocsList = data?.docs;
	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();

	return (
		<Stack>
			<LookupListHeader
				t={t}
				onClickAddButton={onClickAddButton}
				revalidateApiKey={apiLink}
				requiredPermissions={requiredPermissions?.add}
			/>
			{isLoading && <KbListSecondaryCardLoading />}
			{lookupDocsList && lookupDocsList?.length > 0 && (
				<Grid gutter="sm">
					{lookupDocsList?.map((item) => (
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
			{!isLoading && !lookupDocsList?.length && (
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

export default LookupListWrapper;
