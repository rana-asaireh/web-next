import {ReactNode} from 'react';
import {Box, Flex} from '@mantine/core';
import DropdownStatusSearch from '@theme/_lib/components/dropdown-status-search/dropdown-status-search';
import {AGENCY_EMPLOYEE_APIS} from '@agency/_lib/constants/apis';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {IAgencyEmployeeListHeaderProps} from '@agency/_lib/models/agency-employee.interface';
import {AGENCY_PERMISSIONS} from '@agency/_lib/permissions/agency.permissions';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {IAdminUserData, IJobseekerUserData} from '@users/_lib/models/user-data.interface';
import {isAdmin} from '@users/_lib/utils/user-type';
import {CreateEmployee} from '@agency/_lib/components/agency-employees/create-employee';

export const AgencyEmployeeListHeader = ({
	openEmployeeForm,
	employeeFormOpened,
	onCloseEmployeeForm,
	selectedEmployee,
	agencyId
}: IAgencyEmployeeListHeaderProps): ReactNode => {
	const {userFullData} = useCurrentUserContext();
	const {type: userType} = (userFullData as IAdminUserData & IJobseekerUserData) || {};
	const isAdminUser = isAdmin({userType});

	return (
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
				<DropdownStatusSearch revalidateApiKey={AGENCY_EMPLOYEE_APIS.GET_AGENCY_EMPLOYEE_APIS} />
			</Box>
			{isAdminUser ? (
				<KbProtected {...AGENCY_PERMISSIONS.canCreateEmployee()}>
					<CreateEmployee
						openEmployeeForm={openEmployeeForm}
						selectedEmployee={selectedEmployee}
						employeeFormOpened={employeeFormOpened}
						onCloseEmployeeForm={onCloseEmployeeForm}
						agencyId={agencyId}
					/>
				</KbProtected>
			) : (
				<CreateEmployee
					openEmployeeForm={openEmployeeForm}
					selectedEmployee={selectedEmployee}
					employeeFormOpened={employeeFormOpened}
					onCloseEmployeeForm={onCloseEmployeeForm}
					agencyId={agencyId}
				/>
			)}
		</Flex>
	);
};

export default AgencyEmployeeListHeader;
