import {Grid, Flex, GridCol} from '@mantine/core';
import TopSearchWrapper from '@/core/ui/components/jb-top-shared-bar/top-search-wrapper';
import TopSearchPrimaryInput from '@/core/ui/components/jb-top-shared-bar/top-search-primary-input';
import DropdownStatusSearch from '@settings/_lib/components/dropdown-status-search/dropdown-status-search';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import JbDrawerFilterWrapper from '@core/ui/components/jb-drawer-filter/jb-drawer-filter-wrapper';
import {IJbPrimaryFiltersSchema} from '@core/ui/components/jb-primary-filter/models/jb-primary-filter.interface';
import {getJobsStatusOptions} from '@jobs/_lib/utils/admin-jobs-filter-schema';
import {useTranslations} from 'next-intl';
import useJbFetch from '@hooks/use-jb-fetch';
import {ITranslatedEntity} from '@core/ui/components/models/translation.interface';

const AdminJobsTopBar = ({
	filterSchema,
	searchParams
}: {
	filterSchema: IJbPrimaryFiltersSchema[];
	searchParams: Record<string, string | string[]>;
}): React.ReactElement => {
	const t = useTranslations('jobs');
	const {data: jobStatus} = useJbFetch<ITranslatedEntity[]>({
		url: `${JOBS_API_LINKS.JOB_STATUS}`
	});
	const statusOptions = getJobsStatusOptions({t, jobStatus});

	return (
		<TopSearchWrapper>
			<Grid>
				<GridCol span={{base: 'auto', lg: 6}}>
					<TopSearchPrimaryInput />
				</GridCol>
				<GridCol span={{base: 'auto', lg: 6}}>
					<Flex justify="flex-end" gap="sm">
						<DropdownStatusSearch
							revalidateApiKey={JOBS_API_LINKS.JOBS_LIST}
							options={statusOptions}
							name="status"
							defaultSelectedValue="null"
						/>
						<JbDrawerFilterWrapper
							filterSchema={filterSchema}
							apiLink={JOBS_API_LINKS.JOBS_LIST}
							searchParams={searchParams}
						/>
					</Flex>
				</GridCol>
			</Grid>
		</TopSearchWrapper>
	);
};

export default AdminJobsTopBar;
