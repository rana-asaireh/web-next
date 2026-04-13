import {Box} from '@mantine/core';
import {KbButton} from '@bloovo/web-core/ui';
import {IconPlus} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import {IAgencyEmployeeListHeaderProps} from '@agency/_lib/models/agency-employee.interface';
import EmployeeFormModal from '@agency/_lib/components/agency-employees/employee-form-modal';

export const CreateEmployee = ({
	openEmployeeForm,
	employeeFormOpened,
	onCloseEmployeeForm,
	selectedEmployee,
	agencyId
}: IAgencyEmployeeListHeaderProps): React.ReactElement => {
	const tCore = useTranslations('core');

	return (
		<>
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
			<EmployeeFormModal
				opened={employeeFormOpened}
				onClose={onCloseEmployeeForm}
				employee={selectedEmployee}
				agencyId={agencyId}
			/>
		</>
	);
};
