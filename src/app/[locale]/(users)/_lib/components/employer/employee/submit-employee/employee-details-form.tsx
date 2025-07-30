'use client';

import {Grid, GridCol} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {getEmployeeDetailsSchema} from '@users/_lib/utils/submit-employee-schema';
import {KbInputsRenderer} from '@bloovo/web-core/ui';

const EmployeeDetailsForm = ({
	isEmailDisabled = false
}: {
	isEmailDisabled?: boolean;
}): React.ReactNode => {
	const t = useTranslations('employee');
	const employeeDetailsSchema = getEmployeeDetailsSchema({
		t,
		isEmailDisabled
	});

	return (
		<Grid>
			{employeeDetailsSchema.map((inputSchema) => {
				return (
					<GridCol key={inputSchema.name} span={{md: 6, lg: 3}}>
						<KbInputsRenderer inputSchema={inputSchema} />
					</GridCol>
				);
			})}
		</Grid>
	);
};

export default EmployeeDetailsForm;
