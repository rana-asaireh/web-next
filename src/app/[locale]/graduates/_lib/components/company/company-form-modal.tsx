'use client';

import React from 'react';
import {FormProvider} from 'react-hook-form';
import {Grid} from '@mantine/core';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {useCompanyFormModal} from '@graduates/_lib/hooks/company/use-company-form-modal';
import {ICompanyFormModalProps} from '@graduates/_lib/models/company.interface';

const CompanyFormModal = ({opened, onClose, company, queryString}: ICompanyFormModalProps): React.ReactNode => {
	const {form, inputSchema, isSubmitting, modalTitle, submitLabel, closeLabel, handleSubmit, handleClose} =
		useCompanyFormModal({
			company,
			queryString,
			onClose
		});

	return (
		<KbModal
			modalSchema={{
				title: modalTitle,
				submitLabel,
				closeLabel,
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
