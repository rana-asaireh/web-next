'use client';

import {ReactNode, use} from 'react';
import {useTranslations} from 'next-intl';
import LookupListWrapper from '@settings/_lib/components/lookup/lookup-list-wrapper/lookup-list-wrapper';
import {getDropdownItemConfig} from '@settings/_lib/utils/lookups';
import {useParams} from 'next/navigation';
import {IKbListSecondaryCardActions} from '@bloovo/web-core/ui';
import {normalizeString} from '@core-adapter/_lib/utils/general';

const DropdownValuePage = (props: {
	searchParams: Promise<Record<string, string | string[]>>;
}): ReactNode => {
	const t = useTranslations('lookups');
	const {dropdownType, dropdownValue} = useParams() ?? {};
	const {
		requiredPermissions,
		AddFormComponent,
		EditFormComponent,
		ListComponent
	} =
		getDropdownItemConfig({
			dropdownType: normalizeString({text: dropdownType as string}),
			dropdownValue: normalizeString({text: dropdownValue as string})
		}) || {};

	return (
		<LookupListWrapper
			searchParams={use(props.searchParams)}
			requiredPermissions={requiredPermissions}
			t={t}
			AddFormComponent={AddFormComponent}
			EditFormComponent={EditFormComponent}
			ListComponent={
				ListComponent as React.ComponentType<IKbListSecondaryCardActions>
			}
		/>
	);
};

export default DropdownValuePage;
