import {Grid, Flex, GridCol} from '@mantine/core';
import {KbTopSearchPrimaryInput} from '@core-adapter/_lib/components/kb-top-search-primary-input/kb-top-search-primary-input';
import DropdownStatusSearch from '@settings/_lib/components/dropdown-status-search/dropdown-status-search';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {KbDrawerFilterWrapper} from '@core-adapter/_lib/components/kb-primary-filter-wrapper/kb-drawer-filter-wrapper';
import {getJobsStatusOptions} from '@jobs/_lib/utils/admin-jobs-filter-schema';
import {useTranslations} from 'next-intl';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {
	IKbPrimaryFiltersSchema,
	ITranslatedEntity,
	TopSearchWrapper
} from '@bloovo/web-core/ui';

const AdminJobsTopBar = ({
	filterSchema,
	searchParams
}: {
	filterSchema: IKbPrimaryFiltersSchema[];
	searchParams: Record<string, string | string[]>;
}): React.ReactElement => {
	const t = useTranslations('jobs');
	const {data: jobStatus} = useKbFetch<ITranslatedEntity[]>({
		url: `${JOBS_API_LINKS.JOB_STATUS}`
	});
	const statusOptions = getJobsStatusOptions({t, jobStatus});

	return (
		<TopSearchWrapper>
			<Grid>
				<GridCol span={{base: 12, sm: 6}}>
					<KbTopSearchPrimaryInput />
				</GridCol>
				<GridCol span={{base: 12, sm: 6}}>
					<Flex
						justify={{base: 'space-between', sm: 'flex-end'}}
						gap="sm"
					>
						<DropdownStatusSearch
							revalidateApiKey={JOBS_API_LINKS.JOBS_LIST}
							options={statusOptions}
							name="status"
							defaultSelectedValue="null"
						/>
						<KbDrawerFilterWrapper
							filterSchema={filterSchema}
							apiLink={JOBS_API_LINKS.JOBS_LIST}
							searchParamsUrl={searchParams}
						/>
					</Flex>
				</GridCol>
			</Grid>
		</TopSearchWrapper>
	);
};

export default AdminJobsTopBar;
