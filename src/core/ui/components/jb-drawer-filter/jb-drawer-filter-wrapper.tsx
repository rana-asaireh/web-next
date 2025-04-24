'use client';

import JbButton from '@/core/ui/components/jb-button/jb-button';
import {useTranslations} from 'next-intl';
import {useDisclosure} from '@mantine/hooks';
import JbDrawerFilterForm from './jb-drawer-filter-form';
import {useJbDrawerFilter} from './hooks/use-jb-drawer-filter';
import {IJbPrimaryFiltersSchema} from '@core/ui/components/jb-primary-filter/models/jb-primary-filter.interface';
import {getDrawerFilterButtonSchema} from '@core/utils/drawer-filter-schema';

const JbDrawerFilterWrapper = ({
	filterSchema,
	apiLink,
	searchParams
}: {
	filterSchema: IJbPrimaryFiltersSchema[];
	apiLink: string;
	searchParams: Record<string, string | string[]>;
}): React.ReactNode => {
	const t = useTranslations('filter');
	const [
		isFilterDrawerOpened,
		{open: openFilterDrawer, close: closeFilterDrawer}
	] = useDisclosure(false);
	const {filterCounter} = useJbDrawerFilter({filterSchema});

	return (
		<>
			<JbButton
				schema={getDrawerFilterButtonSchema({
					t,
					count: filterCounter
				})}
				onClick={openFilterDrawer}
			/>

			<JbDrawerFilterForm
				searchParamsUrl={
					searchParams as Record<string, string | string[]>
				}
				filterSchema={filterSchema}
				isFilterDrawerOpened={isFilterDrawerOpened}
				closeFilterDrawer={closeFilterDrawer}
				t={t}
				apiLink={apiLink}
			/>
		</>
	);
};

export default JbDrawerFilterWrapper;
