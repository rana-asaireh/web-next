'use client';

import {ReactNode, use, useState} from 'react';
import {useTranslations} from 'next-intl';
import LookupsListWrapper from '@settings/_lib/components/lookups/lookups-list-wrapper/lookups-list-wrapper';
import {getDropdownItemConfig} from '@settings/_lib/utils/lookups';
import {useParams} from 'next/navigation';
import {normalizeString} from '@core-adapter/_lib/utils/general';
import {IKbListCardItem} from '@bloovo/web-core/ui';

const LookupsPage = (props: {
	searchParams: Promise<Record<string, string | string[]>>;
}): ReactNode => {
	const t = useTranslations('lookups');
	const [openAdd, setOpenAdd] = useState(false);
	const [openEdit, setOpenEdit] = useState(false);
	const [selectedItem, setSelectedItem] = useState<IKbListCardItem | null>(
		null
	);
	const {lookupType, lookupValue} = useParams() ?? {};
	const {
		requiredPermissions,
		AddFormComponent,
		EditFormComponent,
		ListComponent,
		SubmitForm,
		formInputsSchema
	} =
		getDropdownItemConfig({
			lookupType: normalizeString({text: lookupType as string}),
			lookupValue: normalizeString({text: lookupValue as string})
		}) || {};

	return (
		<>
			<LookupsListWrapper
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

export default LookupsPage;
