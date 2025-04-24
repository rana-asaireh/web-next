'use client';

import JbInputsRenderer from '@/core/ui/components/jb-inputs-renderer/jb-inputs-renderer';
import {Divider, Group, InputError, InputLabel, Stack} from '@mantine/core';
import {getEmployeePermissionsSelectAllSchema} from '@users/_lib/utils/submit-employee-schema';
import {useTranslations} from 'next-intl';
import useEmployeePermissions from '../hooks/use-employee-permissions';
import EmployeePermissionsLoading from '../employee-permissions-loading';
import {ReactNode} from 'react';

const PermissionsList = (): ReactNode => {
	const t = useTranslations('employee');
	const {
		updatedPermissionsData,
		isLoading,
		isSelectAllDisabled,
		hasSelectAllValue,
		setLatestActiveField
	} = useEmployeePermissions();

	return (
		<Stack>
			<Stack gap="xs">
				<Group>
					<InputLabel required>{t('permissions')}</InputLabel>
					<JbInputsRenderer
						inputSchema={{
							...getEmployeePermissionsSelectAllSchema({
								t,
								hasSelectAllValue
							}),
							disabled: isSelectAllDisabled
						}}
						onInputChange={(event) =>
							setLatestActiveField(event.inputName)
						}
					/>
				</Group>
				<InputError id="permissions"></InputError>
			</Stack>
			<Divider />
			{isLoading && <EmployeePermissionsLoading />}
			{!isLoading &&
				updatedPermissionsData?.map(({optionsSchema}) => (
					<Stack key={optionsSchema.name}>
						<JbInputsRenderer inputSchema={optionsSchema} />
						<Divider />
					</Stack>
				))}
		</Stack>
	);
};

export default PermissionsList;
