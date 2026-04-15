import React from 'react';
import {FormProvider} from 'react-hook-form';
import {Grid} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {useEmployeeFormModal} from '@agency/_lib/hooks/use-employee-form-modal';
import {IEmployeeFormModalProps} from '@agency/_lib/models/agency-employee.interface';
import {handleFormErrors} from '@bloovo/web-core/error';

const SubmitEmployeeModal = ({opened, onClose, employee, agencyId}: IEmployeeFormModalProps): React.ReactNode => {
	const t = useTranslations('agency');
	const {form, inputSchema, isSubmitting, isEditMode, handleSubmit, handleClose} = useEmployeeFormModal({
		employee,
		agencyId,
		onClose
	});
	const modalTitle = isEditMode ? t('update_employee') : t('create_new_employee');

	return (
		<KbModal
			modalSchema={{
				title: modalTitle,
				submitLabel: isEditMode ? t('update') : t('add'),
				closeLabel: t('close'),
				closeIcon: true,
				disabled: isSubmitting,
				size: 'lg'
			}}
			isModalFooterDisabled={isSubmitting}
			opened={opened}
			onCloseModal={handleClose}
			onSubmitClick={form.handleSubmit(handleSubmit, handleFormErrors)}
		>
			<FormProvider {...form}>
				<form onSubmit={form.handleSubmit(handleSubmit, handleFormErrors)}>
					<Grid gutter="md">
						{inputSchema.map((schema) => (
							<Grid.Col key={schema.name} span={{base: 12, md: 6}}>
								<KbInputsRenderer inputSchema={schema} />
							</Grid.Col>
						))}
					</Grid>
				</form>
			</FormProvider>
		</KbModal>
	);
};

export default SubmitEmployeeModal;
