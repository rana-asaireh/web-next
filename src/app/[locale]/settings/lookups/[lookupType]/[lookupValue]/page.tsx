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
		t
	});

	return (
		<>
			<LookupListComponentWrapper
				searchParams={use(props.searchParams)}
				requiredPermissions={PERMISSIONS}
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
					searchParams={use(props.searchParams)}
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
					searchParams={use(props.searchParams)}
				/>
			)}
		</>
	);
};

export default LookupsPage;
