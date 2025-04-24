'use client';

import PrimaryFilterWrapper from '@/core/ui/components/jb-primary-filter/primary-filter-wrapper';
import {IJbPrimaryFiltersSchema} from '@core/ui/components/jb-primary-filter/models/jb-primary-filter.interface';
import JbDrawer from '@core/ui/components/jb-drawer/jb-drawer';
import {ITranslateFunction} from '@core/models/translation.interface';

const JbDrawerFilterForm = ({
	searchParamsUrl,
	filterSchema,
	closeFilterDrawer,
	isFilterDrawerOpened,
	t,
	apiLink
}: {
	searchParamsUrl: Record<string, string | string[]>;
	filterSchema: IJbPrimaryFiltersSchema[];
	closeFilterDrawer: () => void;
	isFilterDrawerOpened: boolean;
	t: ITranslateFunction;
	apiLink: string;
}): React.ReactNode => {
	return (
		<JbDrawer
			onClose={closeFilterDrawer}
			opened={isFilterDrawerOpened}
			withHeader
			size="md"
			title={t('filter')}
			lockScroll={false}
		>
			<PrimaryFilterWrapper
				filterSchema={filterSchema}
				searchParams={searchParamsUrl}
				apiLink={apiLink}
				updateOnSubmit={true}
			/>
		</JbDrawer>
	);
};

export default JbDrawerFilterForm;
