'use client';

import React from 'react';
import {useTranslations} from 'next-intl';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {handleFormErrors} from '@bloovo/web-core/error';
import {useStageTemplateActions} from '@settings/_lib/hooks/stages-builder/stages-builder-template-list/use-stage-template-actions';
import {useStageTemplateForm} from '@settings/_lib/hooks/stages-builder/stages-builder-template-list/use-stage-template-form';
import {IStageTemplateNameModalProps} from '@settings/_lib/models/stages-builder/stage.interface';
import {StageTemplateForm} from '@settings/_lib/components/stages-builder/stages-builder-template-list/stage-template-form';

export const StageTemplateNameModal = ({
	isOpen,
	template,
	onClose,
	onTemplateUpdated
}: IStageTemplateNameModalProps): React.ReactElement => {
	const t = useTranslations('stages_builder');
	const tOthers = useTranslations('others');
	const {isLoadingSubmitStageTemplate, submitStageTemplate: submitStageTemplateAction} = useStageTemplateActions();
	const actionType = template ? 'update' : 'create';
	const {methods, onSubmit, inputSchemas, isLoadingLanguages} = useStageTemplateForm({
		isOpenTemplateModal: isOpen,
		actionType,
		submitStageTemplate: async (stageTemplateSubmission) => {
			await submitStageTemplateAction(stageTemplateSubmission);
			onTemplateUpdated?.();
		},
		onClose,
		template
	});
	const {handleSubmit} = methods;
	const title = template ? t('edit_template_details') : t('create_new_template');

	return (
		<KbModal
			modalSchema={{
				closeIcon: true,
				closeLabel: tOthers('close'),
				submitLabel: tOthers('submit'),
				title
			}}
			opened={isOpen}
			onCloseModal={onClose}
			onSubmitClick={handleSubmit(onSubmit, handleFormErrors)}
			isModalFooterDisabled={isLoadingSubmitStageTemplate || isLoadingLanguages}
		>
			<StageTemplateForm
				methods={methods}
				onSubmit={onSubmit}
				inputSchemas={inputSchemas}
				isLoadingLanguages={isLoadingLanguages}
			/>
		</KbModal>
	);
};
