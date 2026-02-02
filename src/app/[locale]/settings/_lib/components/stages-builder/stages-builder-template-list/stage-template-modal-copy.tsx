'use client';

import React from 'react';
import {useTranslations} from 'next-intl';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {handleFormErrors} from '@bloovo/web-core/error';
import {useStageTemplateActions} from '@settings/_lib/hooks/stages-builder/stages-builder-template-list/use-stage-template-actions';
import {useStageTemplateForm} from '@settings/_lib/hooks/stages-builder/stages-builder-template-list/use-stage-template-form';
import {IStageTemplateModalCopyProps} from '@settings/_lib/models/stages-builder/stage.interface';
import {StageTemplateForm} from '@settings/_lib/components/stages-builder/stages-builder-template-list/stage-template-form';

export const StageTemplateModalCopy = ({
	isOpenTemplateModal,
	onClose,
	template,
	modalTitle,
	submitLabel
}: IStageTemplateModalCopyProps): React.ReactElement => {
	const t = useTranslations('stages_builder');
	const {isLoadingSubmitStageTemplate, submitStageTemplate} = useStageTemplateActions();
	const {methods, stageBuilderTemplateInputSchema, onSubmit} = useStageTemplateForm({
		isOpenTemplateModal,
		actionType: 'copy',
		submitStageTemplate,
		onClose,
		template
	});
	const {handleSubmit} = methods;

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
			<StageTemplateForm
				methods={methods}
				stageBuilderTemplateInputSchema={stageBuilderTemplateInputSchema}
				onSubmit={onSubmit}
			/>
		</KbModal>
	);
};
