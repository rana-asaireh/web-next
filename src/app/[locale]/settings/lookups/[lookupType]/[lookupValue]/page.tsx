'use client';

import {ReactNode, use} from 'react';
import {useTranslations} from 'next-intl';
import {getLookupsItemConfig} from '@settings/_lib/utils/lookups';
import {useParams} from 'next/navigation';
import {ILookup} from '@settings/_lib/models/lookups.interface';
import useLookupValues from '@settings/_lib/hooks/use-lookup-values';
import {PERMISSIONS} from '@settings/_lib/constants/lookups.constant';
import {LookupsType, LookupsValues} from '@settings/_lib/models/lookups.type';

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
		translationKey
	} =
		getLookupsItemConfig({
			lookupType,
			lookupValue
		}) || {};

	const {
		showAddModal,
		showEditModal,
		selectedItem,
		setShowAddModal,
		setShowEditModal,
		setSelectedItem,
		handleDelete,
		handleReorder
	} = useLookupValues({
		searchParams: use(props.searchParams),
		t
	});

	return (
		<>
			<LookupListComponentWrapper
				searchParams={use(props.searchParams)}
				requiredPermissions={PERMISSIONS}
				t={t}
				onClickAddButton={() => setShowAddModal(true)}
				onClickEditButton={({item}) => {
					setSelectedItem(item);
					setShowEditModal(true);
				}}
				onClickDeleteButton={handleDelete}
				onReorder={handleReorder}
			/>

			{AddLookupFormComponent && showAddModal && (
				<AddLookupFormComponent
					t={t}
					opened={showAddModal}
					lookupType={lookupType}
					modalHeaderTranslationKey={translationKey}
					close={() => setShowAddModal(false)}
					formInputsSchema={formInputsSchema}
					SubmitLookupFormComponent={SubmitLookupFormComponent}
				/>
			)}

			{EditLookupFormComponent && showEditModal && (
				<EditLookupFormComponent
					t={t}
					opened={showEditModal}
					close={() => setShowEditModal(false)}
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
