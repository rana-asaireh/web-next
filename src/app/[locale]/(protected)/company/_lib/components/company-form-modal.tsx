'use client';

import React from 'react';
import {FormProvider} from 'react-hook-form';
import {Grid, Title} from '@mantine/core';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {useCompanyFormModal} from '@company/_lib/hooks/use-company-form-modal';
import {ICompanyFormModalProps} from '@company/_lib/models/company.interface';
import {useTranslations} from 'next-intl';
import {handleFormErrors} from '@bloovo/web-core/error';

const CompanyFormModal = ({opened, onClose, company, queryString}: ICompanyFormModalProps): React.ReactNode => {
	const t = useTranslations('companies');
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
							<React.Fragment key={schema.name}>
								{schema.name === 'contact_person_name' && (
									<Grid.Col span={12} mb="-sm">
										<Title order={6} c={LAYOUT_COLORS.BLACK}>
											{t('contact_person_details')}
										</Title>
									</Grid.Col>
								)}
								<Grid.Col span={schema.columnsSpan ?? 12}>
									<KbInputsRenderer inputSchema={schema} />
								</Grid.Col>
							</React.Fragment>
						))}
					</Grid>
				</form>
			</FormProvider>
		</KbModal>
	);
};

export default CompanyFormModal;
