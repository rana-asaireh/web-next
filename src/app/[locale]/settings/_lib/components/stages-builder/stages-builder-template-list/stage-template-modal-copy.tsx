'use client';

import React from 'react';
import {useTranslations} from 'next-intl';
import {FormProvider} from 'react-hook-form';
import {Stack} from '@mantine/core';
import {KbInputsRenderer, InputSchema} from '@bloovo/web-core/ui';
import {handleFormErrors} from '@bloovo/web-core/error';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {useStageTemplateActions} from '@settings/_lib/hooks/stages-builder/stages-builder-template-list/use-stage-template-actions';
import {useCreateStageTemplateForm} from '@settings/_lib/hooks/stages-builder/stages-builder-template-list/use-create-stage-template-form';
import {IStageTemplate, IStageTemplateFormValues} from '@settings/_lib/models/stages-builder/stage.interface';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {LANGUAGES} from '@bloovo/web-core/constants';

export interface IStageTemplateModalCopyProps {
	isOpenTemplateModal: boolean;
	template?: IStageTemplate;
	modalTitle: string;
	submitLabel: string;
	onClose: () => void;
}

export const StageTemplateModalCopy = ({
	isOpenTemplateModal,
	onClose,
	template,
	modalTitle,
	submitLabel
}: IStageTemplateModalCopyProps): React.ReactElement => {
	const t = useTranslations('stages_builder');
	const {isLoadingSubmitStageTemplate, submitStageTemplate} = useStageTemplateActions();
	const {methods, stageBuilderTemplateInputSchema} = useCreateStageTemplateForm({
		isOpenTemplateModal
	});
	const {handleSubmit, reset} = methods;

	const onSubmit = async (values: IStageTemplateFormValues) => {
		const name = getFieldTranslation({field: values, locale: LANGUAGES.en.abbreviation});
		await submitStageTemplate({
			actionType: 'copy',
			payload: {
				...values,
				...(template ? {stage_template_id: template?._id || ''} : {}),
				name
			},
			closeModal: onClose,
			resetForm: reset
		});
	};

	return (
		<KbModal
			modalSchema={{
				title: modalTitle,
				type: 'submit',
				closeIcon: true,
				closeLabel: t('close'),
				submitLabel: submitLabel
			}}
			opened={isOpenTemplateModal}
			onCloseModal={onClose}
			onSubmitClick={handleSubmit(onSubmit, handleFormErrors)}
			isModalFooterDisabled={isLoadingSubmitStageTemplate}
		>
			<FormProvider {...methods}>
				<form onSubmit={handleSubmit(onSubmit, handleFormErrors)}>
					<Stack gap="md">
						{stageBuilderTemplateInputSchema?.map((inputSchema: InputSchema) => {
							return <KbInputsRenderer key={inputSchema.name} inputSchema={inputSchema} />;
						})}
					</Stack>
				</form>
			</FormProvider>
		</KbModal>
	);
};
