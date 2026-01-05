'use client';

import React from 'react';
import {FormProvider} from 'react-hook-form';
import {Grid, GridCol} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {useAgencyFormModal} from '../hooks/use-agency-form-modal';
import {IAgencyFormModalProps} from '../models/agency.interface';

/**
 * Modal component for creating and updating agencies
 * Uses useAgencyFormModal hook for form logic
 */
const AgencyFormModal = ({opened, onClose, agency, queryString}: IAgencyFormModalProps): React.ReactNode => {
	const t = useTranslations('agency');

	const {form, inputSchema, isSubmitting, handleSubmit, isEditMode} = useAgencyFormModal({
		agency,
		queryString,
		onClose
	});

	const modalTitle = isEditMode ? t('update') : t('create_new_agency');

	return (
		<FormProvider {...form}>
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
				setOpened={onClose}
				onCloseModal={onClose}
				onSubmitClick={handleSubmit}
			>
				<Grid gutter="md">
					{inputSchema.map((schema) => (
						<GridCol key={schema.name} span={schema.columnsSpan}>
							<KbInputsRenderer inputSchema={schema} />
						</GridCol>
					))}
				</Grid>
			</KbModal>
		</FormProvider>
	);
};

export default AgencyFormModal;
