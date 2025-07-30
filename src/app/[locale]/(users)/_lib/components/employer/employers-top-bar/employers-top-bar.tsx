import {Grid, Flex, GridCol} from '@mantine/core';
import {
	getEmployersStatusOptions,
	getEmployersFilterFormSchema
} from '@users/_lib/utils/employers-filter-schema';
import {useTranslations} from 'next-intl';
import DropdownStatusSearch from '@settings/_lib/components/dropdown-status-search/dropdown-status-search';
import {EMPLOYERS_APIS} from '@users/_lib/constants/apis';
import {KbDrawerFilterWrapper} from '@core-adapter/_lib/components/kb-primary-filter-wrapper/kb-drawer-filter-wrapper';
import {TopSearchWrapper} from '@bloovo/web-core/ui';
import {KbTopSearchPrimaryInput} from '@core-adapter/_lib/components/kb-top-search-primary-input/kb-top-search-primary-input';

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
				<GridCol span={{base: 12, sm: 6}}>
					<KbTopSearchPrimaryInput />
				</GridCol>
				<GridCol span={{base: 12, sm: 6}}>
					<Flex
						justify={{base: 'space-between', sm: 'flex-end'}}
						gap="sm"
					>
						<DropdownStatusSearch
							revalidateApiKey={EMPLOYERS_APIS.EMPLOYERS_LIST}
							options={dropdownStatusOptions}
							name="isActive"
							defaultSelectedValue="null"
						/>
						<KbDrawerFilterWrapper
							searchParamsUrl={searchParams}
							filterSchema={employersFilterSchema}
							apiLink={EMPLOYERS_APIS.EMPLOYERS_LIST}
						/>
					</Flex>
				</GridCol>
			</Grid>
		</TopSearchWrapper>
	);
};

export default EmployersTopBar;
