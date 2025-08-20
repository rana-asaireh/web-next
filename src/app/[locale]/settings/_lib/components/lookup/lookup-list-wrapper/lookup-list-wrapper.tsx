'use client';

import {Box, Flex, Grid, GridCol, Stack} from '@mantine/core';
import LookupListHeader from '../lookup-list-header/lookup-list-header';
import {
	IDropdownLookupListWrapper,
	IElasticHit
} from '@settings/_lib/models/lookups.interface';
import {
	KbListSecondaryCardLoading,
	KbNoResultWrapper,
	IKbListCardItem,
	TranslationDetails
} from '@bloovo/web-core/ui';
import {
	convertSearchParamsToQueryString,
	getFieldTranslation
} from '@bloovo/web-core/utils';
import {KbPagination} from '@core-adapter/_lib/components/kb-pagination/kb-pagination';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import useDropdownValues from '@settings/_lib/hooks/use-dropdown-values';
import {useLocale} from 'next-intl';

const LookupListWrapper = ({
	searchParams,
	icon,
	requiredPermissions,
	t,
	onClickAddButton,
	onClickEditButton,
	onClickDeleteButton,
	ListComponent
}: IDropdownLookupListWrapper): React.ReactNode => {
	const locale = useLocale().toUpperCase();
	const queryString = convertSearchParamsToQueryString({searchParams});
	const {data, isLoading, url, dropdownType, deleteItem} = useDropdownValues({
		searchParams
	});

	const lookupDocsList = data?.docs;
	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();

	const handleDelete = async ({
		actionType,
		item
	}: {
		actionType: string;
		item: IKbListCardItem;
	}) => {
		await deleteItem({id: item?._id, restore: actionType !== 'delete'});
	};

	return (
		<Stack>
			<LookupListHeader
				t={t}
				onClickAddButton={onClickAddButton}
				revalidateApiKey={url}
				requiredPermissions={requiredPermissions?.add}
			/>

			{isLoading && <KbListSecondaryCardLoading />}

			{lookupDocsList && !!lookupDocsList?.length && (
				<Grid gutter="sm">
					{lookupDocsList?.map((item: IElasticHit) => {
						const source = item?._source;

						return (
							<GridCol span={{sm: 6, lg: 4}} key={item._id}>
								<ListComponent
									item={item}
									icon={icon}
									title={
										source?.name ||
										getFieldTranslation({
											field: source,
											translationKey:
												dropdownType as keyof TranslationDetails,
											locale
										})
									}
									requiredPermissions={{
										edit: requiredPermissions?.edit as string[],
										deleteRestore:
											requiredPermissions?.deleteRestore as string[],
										add: requiredPermissions?.add as string[]
									}}
									t={t}
									onClickEditButton={() =>
										onClickEditButton?.({
											item: item as IKbListCardItem
										})
									}
									onClickDeleteButton={
										onClickDeleteButton || handleDelete
									}
									allowedUserTypes={[USER_TYPE.ADMIN]}
									hasPermission={hasPermission}
									isAllowedUserTypeToPerformAction={
										isAllowedUserTypeToPerformAction
									}
								/>
							</GridCol>
						);
					})}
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
