'use client';

import {ReactNode, use} from 'react';
import {useTranslations} from 'next-intl';
import {getLookupsItemConfig} from '@settings/_lib/utils/lookups';
import {useParams} from 'next/navigation';
import {ILookup} from '@settings/_lib/models/lookups.interface';
import useLookupValues from '@settings/_lib/components/lookups/hooks/use-lookup-values';
import {LookupsType, LookupsValues} from '@settings/_lib/models/lookups.type';
import {buildLookupPermissionMethods} from '@settings/_lib/permissions/settings.lookups.permissions';

const LookupsPage = (props: {
	searchParams: Promise<Record<string, string | string[]>>;
}): ReactNode => {
	const t = useTranslations('lookups');
	const {lookupType, lookupValue} =
		useParams<{lookupType: LookupsType; lookupValue: LookupsValues}>() ??
		{};

	const {
		AddLookupFormComponent,
		EditLookupFormComponent,
		LookupListComponentWrapper,
		SubmitLookupFormComponent,
		formInputsSchema,
		translationKey,
		listOrder,
		permissionsKey
	} =
		getLookupsItemConfig({
			lookupType,
			lookupValue
		}) || {};

	const {
		isAddLookupModalShown,
		isEditLookupModalShown,
		selectedItem,
		setShowAddLookupModal,
		setShowEditLookupModal,
		setSelectedItem,
		handleDelete,
		handleReorder
	} = useLookupValues({
		searchParams: use(props.searchParams),
		t,
		listOrder
	});

	const lookupPermissions = buildLookupPermissionMethods({
		lookupKey: permissionsKey
	});

	const requiredPermissions = {
		add: lookupPermissions.canAddLookupItem().requiredPermissions,
		edit: lookupPermissions.canEditLookupItem().requiredPermissions,
		deleteRestore:
			lookupPermissions.canDeleteLookupItem().requiredPermissions
	};

	return (
		<>
			<LookupListComponentWrapper
				searchParams={use(props.searchParams)}
				requiredPermissions={requiredPermissions}
				listOrder={listOrder ?? 'created_at:desc'}
				t={t}
				onClickAddButton={() => setShowAddLookupModal(true)}
				onClickEditButton={({item}) => {
					setSelectedItem(item);
					setShowEditLookupModal(true);
				}}
				onClickDeleteButton={handleDelete}
				onReorder={handleReorder}
			/>

			{AddLookupFormComponent && isAddLookupModalShown && (
				<AddLookupFormComponent
					t={t}
					opened={isAddLookupModalShown}
					lookupType={lookupType}
					modalHeaderTranslationKey={translationKey}
					close={() => setShowAddLookupModal(false)}
					formInputsSchema={formInputsSchema}
					SubmitLookupFormComponent={SubmitLookupFormComponent}
				/>
			)}

			{EditLookupFormComponent && isEditLookupModalShown && (
				<EditLookupFormComponent
					t={t}
					opened={isEditLookupModalShown}
					close={() => setShowEditLookupModal(false)}
					item={selectedItem as ILookup}
					lookupType={lookupType}
					formInputsSchema={formInputsSchema}
					SubmitLookupFormComponent={SubmitLookupFormComponent}
				/>
			)}
		</>
	);
};

export default LookupsPage;
