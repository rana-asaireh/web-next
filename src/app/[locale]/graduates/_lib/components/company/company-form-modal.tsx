'use client';

import React from 'react';
import {FormProvider} from 'react-hook-form';
import {Grid} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {useCompanyFormModal} from '@graduates/_lib/hooks/company/use-company-form-modal';
import {ICompanyFormModalProps} from '@graduates/_lib/models/company.interface';

const CompanyFormModal = ({opened, onClose, company, queryString}: ICompanyFormModalProps): React.ReactNode => {
	const t = useTranslations('company');
	const {form, inputSchema, isSubmitting, isEditMode, handleSubmit, handleClose} = useCompanyFormModal({
		company,
		queryString,
		onClose
	});
	const modalTitle = isEditMode ? t('update') : t('create_new_company');

	return (
		<KbModal
			modalSchema={{
				title: modalTitle,
				submitLabel: t('save'),
				closeLabel: t('cancel'),
				closeIcon: true,
				disabled: isSubmitting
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
							<Grid.Col key={schema.name} span={schema.columnsSpan ?? 12}>
								<KbInputsRenderer inputSchema={schema} />
							</Grid.Col>
						))}
					</Grid>
				</form>
			</FormProvider>
		</KbModal>
	);
};

export default CompanyFormModal;
