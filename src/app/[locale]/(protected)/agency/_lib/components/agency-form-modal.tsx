'use client';

import React from 'react';
import {FormProvider} from 'react-hook-form';
import {Grid} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {useAgencyFormModal} from '@agency/_lib/hooks/use-agency-form-modal';
import {IAgencyFormModalProps} from '@agency/_lib/models/agency.interface';

const AgencyFormModal = ({opened, onClose, agency, queryString = ''}: IAgencyFormModalProps): React.ReactNode => {
	const t = useTranslations('agency');
	const {form, inputSchema, isSubmitting, isEditMode, handleSubmit, handleClose} = useAgencyFormModal({
		agency,
		queryString,
		onClose
	});
	const modalTitle = isEditMode ? t('update') : t('create_new_agency');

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
			onSubmitClick={handleSubmit}
		>
			<FormProvider {...form}>
				<form onSubmit={handleSubmit}>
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

export default AgencyFormModal;
