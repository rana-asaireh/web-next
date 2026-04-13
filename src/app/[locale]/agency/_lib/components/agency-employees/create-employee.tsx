import {Box} from '@mantine/core';
import {KbButton} from '@bloovo/web-core/ui';
import {IconPlus} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import {IAgencyEmployeeListHeaderProps} from '@agency/_lib/models/agency-employee.interface';
import SubmitEmployeeModal from '@agency/_lib/components/agency-employees/submit-employee-modal';
import useAgencyEmployeeList from '@agency/_lib/hooks/use-agency-employee-list';

export const CreateEmployee = ({agencyId}: IAgencyEmployeeListHeaderProps): React.ReactElement => {
	const tCore = useTranslations('core');
	const {employeeFormOpened, openEmployeeForm, onCloseEmployeeForm} = useAgencyEmployeeList({
		agencyId
	});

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
			<SubmitEmployeeModal opened={employeeFormOpened} onClose={onCloseEmployeeForm} agencyId={agencyId} />
		</>
	);
};
