'use client';

import {ReactNode, use, useState} from 'react';
import {useTranslations} from 'next-intl';
import LookupListWrapper from '@settings/_lib/components/lookup/lookup-list-wrapper/lookup-list-wrapper';
import {getDropdownItemConfig} from '@settings/_lib/utils/lookups';
import {useParams} from 'next/navigation';
import {normalizeString} from '@core-adapter/_lib/utils/general';
import {IKbListCardItem} from '@bloovo/web-core/ui';

const DropdownValuePage = (props: {
	searchParams: Promise<Record<string, string | string[]>>;
}): ReactNode => {
	const t = useTranslations('lookups');
	const [openAdd, setOpenAdd] = useState(false);
	const [openEdit, setOpenEdit] = useState(false);
	const [selectedItem, setSelectedItem] = useState<IKbListCardItem | null>(
		null
	);
	const {dropdownType, dropdownValue} = useParams() ?? {};
	const {
		requiredPermissions,
		AddFormComponent,
		EditFormComponent,
		ListComponent,
		SubmitForm,
		formInputsSchema
	} =
		getDropdownItemConfig({
			dropdownType: normalizeString({text: dropdownType as string}),
			dropdownValue: normalizeString({text: dropdownValue as string})
		}) || {};

	return (
		<>
			<LookupListWrapper
				searchParams={use(props.searchParams)}
				requiredPermissions={requiredPermissions}
				t={t}
				ListComponent={ListComponent}
				onClickAddButton={() => setOpenAdd(true)}
				onClickEditButton={({item}) => {
					setSelectedItem(item);
					setOpenEdit(true);
				}}
			/>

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
		</>
	);
};

export default DropdownValuePage;
