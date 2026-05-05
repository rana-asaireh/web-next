'use client';

import React from 'react';
import {FormProvider} from 'react-hook-form';
import {Grid} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {InputSchema, KbInputsRenderer} from '@bloovo/web-core/ui';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {ILanguagesFormModalProps} from '@system-admin/_lib/models/system-language.interface';
import {useSystemLanguageActions} from '@system-admin/_lib/hooks/languages/use-system-language-actions';

const LanguagesSubmitModal = ({opened, onCloseAction, language}: ILanguagesFormModalProps): React.ReactNode => {
	const t = useTranslations('languages');
	const {methods, inputSchema, isSubmitting, isEditMode, handleSubmit, handleClose} = useSystemLanguageActions({
		language,
		onCloseAction
	});

	const modalTitle = isEditMode ? t('update_language') : t('create_language');

	return (
		<KbModal
			modalSchema={{
				title: modalTitle,
				submitLabel: isEditMode ? t('update') : t('create'),
				closeLabel: t('close'),
				closeIcon: true,
				disabled: isSubmitting || !methods.formState.isValid
			}}
			isModalFooterDisabled={isSubmitting}
			opened={opened}
			onCloseModal={handleClose}
			onSubmitClick={handleSubmit}
		>
			<FormProvider {...methods}>
				<form onSubmit={handleSubmit}>
					<Grid>
						{inputSchema.map((schema: InputSchema) => (
							<Grid.Col key={schema.name}>
								<KbInputsRenderer inputSchema={schema} />
							</Grid.Col>
						))}
					</Grid>
				</form>
			</FormProvider>
		</KbModal>
	);
};

export default LanguagesSubmitModal;
