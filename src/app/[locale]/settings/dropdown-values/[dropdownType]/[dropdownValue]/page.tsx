'use client';

import {ReactNode, use} from 'react';
import {useTranslations} from 'next-intl';
import LookupListWrapper from '@settings/_lib/components/lookup/lookup-list-wrapper/lookup-list-wrapper';
import {getDropdownItemConfig} from '@settings/_lib/utils/lookups';
import {useParams} from 'next/navigation';

const DropdownValuePage = (props: {
	searchParams: Promise<Record<string, string | string[]>>;
}): ReactNode => {
	const t = useTranslations('lookups');
	const {dropdownType, dropdownValue} = useParams() ?? {};
	const {requiredPermissions, AddFormComponent, EditFormComponent} =
		getDropdownItemConfig({
			dropdownType: dropdownType as string,
			dropdownValue: dropdownValue as string
		}) || {};

	return (
		<LookupListWrapper
			searchParams={use(props.searchParams)}
			requiredPermissions={requiredPermissions}
			t={t}
			AddFormComponent={AddFormComponent}
			EditFormComponent={EditFormComponent}
		/>
	);
};

export default DropdownValuePage;
