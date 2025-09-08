'use client';

import {ReactNode, use} from 'react';
import {useTranslations} from 'next-intl';
import LookupsListWrapper from '@settings/_lib/components/lookups/lookups-list-wrapper/lookups-list-wrapper';
import {getDropdownItemConfig} from '@settings/_lib/utils/lookups';
import {useParams} from 'next/navigation';
import {normalizeString} from '@core-adapter/_lib/utils/general';
import {IElasticHit} from '@settings/_lib/models/lookups.interface';
import useDropdownValues from '@settings/_lib/hooks/use-dropdown-values';

const LookupsPage = (props: {
	searchParams: Promise<Record<string, string | string[]>>;
}): ReactNode => {
	const t = useTranslations('lookups');
	const {lookupType, lookupValue} = useParams() ?? {};
	const normalizeType = normalizeString({text: lookupType as string});

	const {
		isDragList,
		requiredPermissions,
		AddFormComponent,
		EditFormComponent,
		ListComponent,
		SubmitFormComponent,
		formInputsSchema
	} =
		getDropdownItemConfig({
			lookupType: normalizeType,
			lookupValue: lookupValue as string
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
	} = useDropdownValues({
		searchParams: use(props.searchParams),
		t,
		isDragList
	});

	return (
		<>
			<LookupsListWrapper
				isDragList={isDragList}
				searchParams={use(props.searchParams)}
				requiredPermissions={requiredPermissions}
				t={t}
				ListComponent={ListComponent}
				onClickAddButton={() => setShowAddModal(true)}
				onClickEditButton={({item}) => {
					setSelectedItem(item);
					setShowEditModal(true);
				}}
				onClickDeleteButton={handleDelete}
				onReorder={handleReorder}
			/>

			{AddFormComponent && showAddModal && (
				<AddFormComponent
					t={t}
					opened={showAddModal}
					lookupType={normalizeType}
					close={() => setShowAddModal(false)}
					formInputsSchema={formInputsSchema}
					SubmitFormComponent={SubmitFormComponent}
				/>
			)}

			{EditFormComponent && showEditModal && (
				<EditFormComponent
					t={t}
					opened={showEditModal}
					close={() => setShowEditModal(false)}
					item={selectedItem as IElasticHit}
					lookupType={normalizeType}
					formInputsSchema={formInputsSchema}
					SubmitFormComponent={SubmitFormComponent}
				/>
			)}
		</>
	);
};

export default LookupsPage;
