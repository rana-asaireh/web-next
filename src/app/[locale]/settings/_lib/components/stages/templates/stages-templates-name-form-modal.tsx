'use client';

import React from 'react';
import {useTranslations} from 'next-intl';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {handleFormErrors} from '@bloovo/web-core/error';
import {useStagesTemplatesActions} from '@settings/_lib/hooks/stages/use-stages-templates-actions';
import {useStagesTemplatesForm} from '@settings/_lib/hooks/stages/use-stages-templates-form';
import {IStageTemplateNameFormModalProps} from '@settings/_lib/models/stage.interface';
import {StagesTemplatesForm} from '@settings/_lib/components/stages/templates/stages-templates-form';

export const StagesTemplatesNameFormModal = ({
	actionType,
	opened,
	onClose,
	template,
	onTemplateUpdated
}: IStageTemplateNameFormModalProps): React.ReactElement => {
	const t = useTranslations('stages_builder');
	const tOthers = useTranslations('others');
	const {isLoadingSubmitStageTemplate, submitStageTemplate: submitStageTemplateAction} = useStagesTemplatesActions();
	const {methods, onSubmit, inputSchemas, isLoadingLanguages} = useStagesTemplatesForm({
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
			<StagesTemplatesForm
				methods={methods}
				onSubmit={onSubmit}
				inputSchemas={inputSchemas}
				isLoadingLanguages={isLoadingLanguages}
			/>
		</KbModal>
	);
};
