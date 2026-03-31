import {ReactNode} from 'react';
import {Box, Flex} from '@mantine/core';
import {IconPlus} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import {KbButton} from '@bloovo/web-core/ui';
import DropdownStatusSearch from '@theme/_lib/components/dropdown-status-search/dropdown-status-search';
import {AGENCY_EMPLOYEE_APIS} from '@agency/_lib/constants/apis';
import {AGENCY_EMPLOYEE_PERMISSIONS} from '@agency/_lib/permissions/agency-employee.permissions';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {IAgencyEmployeeListHeaderProps} from '@agency/_lib/models/agency-employee.interface';

export const AgencyEmployeeListHeader = ({openEmployeeForm}: IAgencyEmployeeListHeaderProps): ReactNode => {
	const tCore = useTranslations('core');

	return (
		<>
			<Flex w="100%" gap="sm" direction={{base: 'column', xs: 'row'}}>
				<Box
					flex={1}
					w={{
						base: '100%',
						xs: '100%',
						md: '50%',
						lg: 166
					}}
				>
					<DropdownStatusSearch
						name="status"
						revalidateApiKey={AGENCY_EMPLOYEE_APIS.GET_AGENCY_EMPLOYEE_APIS}
					/>
				</Box>
				<KbProtected {...AGENCY_EMPLOYEE_PERMISSIONS.canCreateEmployee()}>
					<Box
						flex={1}
						w={{
							base: '100%',
							xs: '100%',
							md: '50%',
							lg: 166
						}}
					>
						<KbButton
							schema={{
								leftSection: <IconPlus size={16} />,
								variant: 'filled',
								size: 'lg',
								label: tCore('create_new')
							}}
							onClick={openEmployeeForm}
						/>
					</Box>
				</KbProtected>
			</Flex>
		</>
	);
};

export default AgencyEmployeeListHeader;
