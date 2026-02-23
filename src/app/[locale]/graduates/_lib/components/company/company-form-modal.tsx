'use client';

import React from 'react';
import {FormProvider} from 'react-hook-form';
import {Grid} from '@mantine/core';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {useCompanyFormModal} from '@graduates/_lib/hooks/company/use-company-form-modal';
import {ICompanyFormModalProps} from '@graduates/_lib/models/company.interface';
import {useTranslations} from 'next-intl';
import {handleFormErrors} from '@bloovo/web-core/error';

const CompanyFormModal = ({opened, onClose, company, queryString}: ICompanyFormModalProps): React.ReactNode => {
	const t = useTranslations('company');
	const {form, inputSchema, isSubmitting, modalTitle, onSubmit, handleClose} = useCompanyFormModal({
		company,
		queryString,
		onClose
	});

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
			onSubmitClick={form.handleSubmit(onSubmit, handleFormErrors)}
		>
			<FormProvider {...form}>
				<form onSubmit={form.handleSubmit(onSubmit, handleFormErrors)}>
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
