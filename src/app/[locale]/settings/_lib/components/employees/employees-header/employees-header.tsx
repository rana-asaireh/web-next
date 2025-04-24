'use client';

import JbButton from '@/core/ui/components/jb-button/jb-button';
import {Flex} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {
	getAddNewEmployeeButtonSchema,
	getExportButtonSchema
} from '@settings/_lib/utils/employees-search-schema';
import useEmployees from '@users/_lib/hooks/use-employees';
import DropdownStatusSearch from '@settings/_lib/components/dropdown-status-search/dropdown-status-search';
import {EMPLOYEES_APIS} from '@users/_lib/constants/apis';
import {getEmployeesStatusOptions} from '@users/_lib/utils/employees-filter-schema';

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
		<Flex pb={{base: 'sm', md: 0}} gap="md" align="start">
			<DropdownStatusSearch
				revalidateApiKey={EMPLOYEES_APIS.GET_EMPLOYEES_LIST}
				options={dropdownStatusOptions}
			/>
			<JbButton
				schema={{
					...getExportButtonSchema({t}),
					loading: exportLoading,
					disabled: !employees?.docs?.length
				}}
				onClick={() => exportEmployees()}
			/>
			<JbButton
				schema={getAddNewEmployeeButtonSchema({t})}
				onClick={handleRouteIntoAddEmployeePage}
			/>
		</Flex>
	);
};

export default EmployeesHeader;
