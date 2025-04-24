'use client';

import {Group} from '@mantine/core';
import {useLocale, useTranslations} from 'next-intl';
import JbInputsRenderer from '@/core/ui/components/jb-inputs-renderer/jb-inputs-renderer';
import {getEmployeeRolesSchema} from '@users/_lib/utils/submit-employee-schema';
import {formatRolesData} from '@users/_lib/utils/employee';
import {IEmployeeRole} from '@users/_lib/models/roles-permissions.interface';
import {LanguagesAbbreviations} from '@/core/models/translation.interface';
import useEmployeeRoles from '@users/_lib/hooks/use-employee-roles';
import EmployeeRolesLoading from './employee-roles-loading';

const EmployeeRolesForm = (): React.ReactNode => {
	const t = useTranslations('employee');
	const locale = useLocale();
	const {roles, loading} = useEmployeeRoles();
	const employeeRolesSchema = getEmployeeRolesSchema({t});

	return (
		<>
			{loading && <EmployeeRolesLoading />}
			{!loading && (
				<Group>
					{employeeRolesSchema.map((inputSchema) => {
						return (
							<JbInputsRenderer
								key={inputSchema.name}
								inputSchema={{
									...inputSchema,
									options: formatRolesData({
										roles: roles as IEmployeeRole[],
										locale: locale as LanguagesAbbreviations
									})
								}}
							/>
						);
					})}
				</Group>
			)}
		</>
	);
};

export default EmployeeRolesForm;
