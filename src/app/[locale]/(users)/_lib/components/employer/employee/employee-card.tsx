import {Box, Flex, Group, Stack, Text} from '@mantine/core';
import EmployeeInfo from './employee-info';
import EmployeeActions from './employee-actions';
import EmployeePicture from './employee-picture';
import {IEmployee} from '@users/_lib/models/employee.interface';
import {useLocale, useTranslations} from 'next-intl';
import {
	getEmployeeRoles,
	getEmployeeStatusColor,
	getEmployeeStatusText
} from '@users/_lib/utils/employee';
import {LanguagesAbbreviations} from '@/core/models/translation.interface';
import {IEmployeeRole} from '@users/_lib/models/roles-permissions.interface';
import {useViewportSize} from '@mantine/hooks';

const EmployeeCard = ({
	employee,
	queryString
}: {
	employee: IEmployee;
	queryString?: string;
}): React.ReactNode => {
	const t = useTranslations('employee');
	const locale = useLocale();
	const {width} = useViewportSize();
	const {
		firstName,
		lastName,
		deleted,
		confirmed,
		roles,
		email,
		mobileNumber
	} = employee;
	const employeeFullName = `${firstName} ${lastName}`;
	const isEmployeeDeleted = deleted;
	const isEmployeeConfirmed = confirmed;
	const isInfoWrap = width < 1507;

	return (
		<Flex justify="space-between">
			<Group wrap={isInfoWrap ? 'wrap' : 'nowrap'}>
				<EmployeePicture />
				<Box pt="md">
					<EmployeeInfo
						name={employeeFullName}
						role={getEmployeeRoles({
							roles: roles as IEmployeeRole[],
							locale: locale as LanguagesAbbreviations,
							t
						})}
						email={email}
						phone={mobileNumber}
					/>
				</Box>
			</Group>
			<Stack align="flex-end" gap="xs">
				<Text
					c={getEmployeeStatusColor({
						isEmployeeDeleted,
						isEmployeeConfirmed
					})}
				>
					{getEmployeeStatusText({
						isEmployeeDeleted,
						isEmployeeConfirmed,
						t
					})}
				</Text>
				<EmployeeActions
					employee={employee}
					queryString={queryString}
				/>
			</Stack>
		</Flex>
	);
};

export default EmployeeCard;
