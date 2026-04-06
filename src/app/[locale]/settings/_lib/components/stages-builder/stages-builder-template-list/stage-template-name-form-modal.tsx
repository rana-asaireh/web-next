'use client';

import React from 'react';
import {useTranslations} from 'next-intl';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {handleFormErrors} from '@bloovo/web-core/error';
import {useStageTemplateActions} from '@settings/_lib/hooks/stages-builder/stages-builder-template-list/use-stage-template-actions';
import {useStageTemplateForm} from '@settings/_lib/hooks/stages-builder/stages-builder-template-list/use-stage-template-form';
import {IStageTemplateNameFormModalProps} from '@settings/_lib/models/stages-builder/stage.interface';
import {StageTemplateForm} from '@settings/_lib/components/stages-builder/stages-builder-template-list/stage-template-form';

export const StageTemplateNameFormModal = ({
	actionType,
	opened,
	onClose,
	template,
	onTemplateUpdated
}: IStageTemplateNameFormModalProps): React.ReactElement => {
	const t = useTranslations('stages_builder');
	const tOthers = useTranslations('others');
	const {isLoadingSubmitStageTemplate, submitStageTemplate: submitStageTemplateAction} = useStageTemplateActions();
	const {methods, onSubmit, inputSchemas, isLoadingLanguages} = useStageTemplateForm({
		isOpenTemplateModal: opened,
		actionType,
		submitStageTemplate: onTemplateUpdated
			? async (stageTemplateSubmission) => {
					await submitStageTemplateAction(stageTemplateSubmission);
					onTemplateUpdated();
				}
			: submitStageTemplateAction,
		onClose,
		template
	});
	const {handleSubmit} = methods;
	const titleKeyByAction = {
		create: 'create_new_template',
		update: 'edit_template_details',
		copy: 'copy_template'
	};

	return (
		<KbModal
			modalSchema={{
				closeIcon: true,
				closeLabel: tOthers('close'),
				submitLabel: tOthers('submit'),
				title: t(titleKeyByAction[actionType])
			}}
			opened={opened}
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
