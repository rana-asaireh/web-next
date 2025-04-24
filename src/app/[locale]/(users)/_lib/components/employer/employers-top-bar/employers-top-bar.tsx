import {Grid, Flex, GridCol} from '@mantine/core';
import TopSearchWrapper from '@core/ui/components/jb-top-shared-bar/top-search-wrapper';
import TopSearchPrimaryInput from '@core/ui/components/jb-top-shared-bar/top-search-primary-input';
import JbDrawerFilterWrapper from '@core/ui/components/jb-drawer-filter/jb-drawer-filter-wrapper';
import {
	getEmployersStatusOptions,
	getEmployersFilterFormSchema
} from '@users/_lib/utils/employers-filter-schema';
import {useTranslations} from 'next-intl';
import DropdownStatusSearch from '@settings/_lib/components/dropdown-status-search/dropdown-status-search';
import {EMPLOYERS_API_LINKS} from '@users/_lib/constants/apis';

const EmployersTopBar = ({
	searchParams
}: {
	searchParams: Record<string, string | string[]>;
}): React.ReactElement => {
	const t = useTranslations('employer');
	const employersFilterSchema = getEmployersFilterFormSchema({t});
	const dropdownStatusOptions = getEmployersStatusOptions({t});

	return (
		<TopSearchWrapper>
			<Grid>
				<GridCol span={{base: 'auto', lg: 6}}>
					<TopSearchPrimaryInput />
				</GridCol>
				<GridCol span={{base: 'auto', lg: 6}}>
					<Flex justify="flex-end" gap="sm">
						<DropdownStatusSearch
							revalidateApiKey={
								EMPLOYERS_API_LINKS.EMPLOYERS_LIST
							}
							options={dropdownStatusOptions}
							name="isActive"
							defaultSelectedValue="null"
						/>
						<JbDrawerFilterWrapper
							searchParams={searchParams}
							filterSchema={employersFilterSchema}
							apiLink={EMPLOYERS_API_LINKS.EMPLOYERS_LIST}
						/>
					</Flex>
				</GridCol>
			</Grid>
		</TopSearchWrapper>
	);
};

export default EmployersTopBar;
