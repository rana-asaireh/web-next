'use client';

import {Flex, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {
	getAddNewEmployeeButtonSchema,
	getExportButtonSchema
} from '@settings/_lib/utils/employees-search-schema';
import useEmployees from '@users/_lib/hooks/use-employees';
import DropdownStatusSearch from '@settings/_lib/components/dropdown-status-search/dropdown-status-search';
import {EMPLOYEES_APIS} from '@users/_lib/constants/apis';
import {getEmployeesStatusOptions} from '@users/_lib/utils/employees-filter-schema';
import {KbButton} from '@bloovo/web-core/ui';
import KbProtectedButton from '@core-adapter/_lib/components/kb-protected-button/kb-protected-button';
import {USER_PERMISSIONS} from '@users/_lib/constants/permissions';
import {USER_TYPE} from '@users/_lib/models/user.enum';

const EmployeesHeader = ({
	queryString
}: {
	queryString?: string;
}): React.ReactNode => {
	const t = useTranslations('employees');
	const {
		exportEmployees,
		handleRouteIntoAddEmployeePage,
		exportLoading,
		employees
	} = useEmployees({
		queryString,
		t
	});
	const dropdownStatusOptions = getEmployeesStatusOptions({t});

	return (
		<Flex
			gap={{base: 'md', sm: 'none'}}
			align={{sm: 'center'}}
			direction={{base: 'column', sm: 'row'}}
			justify="space-between"
		>
			<Title order={3}>{t('employees')}</Title>

			<Flex gap="md" direction={{base: 'column', sm: 'row'}}>
				<DropdownStatusSearch
					revalidateApiKey={EMPLOYEES_APIS.GET_EMPLOYEES_LIST}
					options={dropdownStatusOptions}
				/>
				<KbProtectedButton
					requiredPermissions={[
						USER_PERMISSIONS.VIEW_EMPLOYEES,
						USER_PERMISSIONS.EXPORT_EMPLOYEES_REPORT
					]}
					allowedUserTypes={[USER_TYPE.EMPLOYER, USER_TYPE.ADMIN]}
				>
					<KbButton
						schema={{
							...getExportButtonSchema({t}),
							loading: exportLoading,
							disabled: !employees?.docs?.length
						}}
						onClick={() => exportEmployees()}
					/>
				</KbProtectedButton>
				<KbProtectedButton
					requiredPermissions={[
						USER_PERMISSIONS.VIEW_EMPLOYEES,
						USER_PERMISSIONS.ADD_EMPLOYEES
					]}
					allowedUserTypes={[USER_TYPE.EMPLOYER, USER_TYPE.ADMIN]}
				>
					<KbButton
						schema={getAddNewEmployeeButtonSchema({t})}
						onClick={handleRouteIntoAddEmployeePage}
					/>
				</KbProtectedButton>
			</Flex>
		</Flex>
	);
};

export default EmployeesHeader;
