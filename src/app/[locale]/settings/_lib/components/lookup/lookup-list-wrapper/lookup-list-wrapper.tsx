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
	AddFormComponent,
	EditFormComponent,
	ListComponent,
	SubmitForm,
	formInputsSchema
}: IDropdownLookupListWrapper): React.ReactNode => {
	const locale = useLocale().toUpperCase();
	const queryString = convertSearchParamsToQueryString({searchParams});
	const {
		data,
		isLoading,
		url,
		dropdownType,
		openAdd,
		openEdit,
		selectedItem,
		deleteItem,
		setOpenAdd,
		setOpenEdit,
		setSelectedItem
	} = useDropdownValues({searchParams});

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

	const handleAddClick = () => {
		if (onClickAddButton) return onClickAddButton();
		if (AddFormComponent) setOpenAdd(true);
	};

	const handleEditClick = ({item}: {item: IKbListCardItem}) => {
		if (onClickEditButton) return onClickEditButton({item});
		if (EditFormComponent) {
			setSelectedItem(item as IElasticHit);
			setOpenEdit(true);
		}
	};

	return (
		<Stack>
			<LookupListHeader
				t={t}
				onClickAddButton={handleAddClick}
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
									onClickEditButton={handleEditClick}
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

			{AddFormComponent && openAdd && (
				<AddFormComponent
					t={t}
					opened={openAdd}
					close={() => setOpenAdd(false)}
					formInputsSchema={formInputsSchema}
					SubmitFormComponent={SubmitForm}
				/>
			)}

			{EditFormComponent && openEdit && (
				<EditFormComponent
					t={t}
					opened={openEdit}
					close={() => setOpenEdit(false)}
					item={selectedItem as IKbListCardItem}
					formInputsSchema={formInputsSchema}
					SubmitFormComponent={SubmitForm}
				/>
			)}
		</Stack>
	);
};

export default LookupListWrapper;
