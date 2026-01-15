'use client';

import React from 'react';
import {useTranslations} from 'next-intl';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {KbDynamicHtml, MODAL_TYPE, TypeModal} from '@bloovo/web-core/ui';
import {useEvaluationFormLayoutPreview} from './hooks/use-evaluation-form-layout-preview';
import {EvaluationFormLayoutPreviewFooter} from './evaluation-form-layout-preview-footer';
import {IEvaluationFormLayoutPreviewModalProps} from '@settings/_lib/models/evaluation-form-layouts-interface';

export const EvaluationFormLayoutPreviewModal = ({
	opened,
	onClose,
	content
}: IEvaluationFormLayoutPreviewModalProps): React.ReactElement => {
	const t = useTranslations('evaluation_form_layout');
	const {evaluationFormLayoutVariables, contentRef, handlePrint} = useEvaluationFormLayoutPreview();

	return (
		<KbModal
			modalSchema={{
				title: t('view_evaluation'),
				size: 'xl',
				closeIcon: true,
				type: MODAL_TYPE.INFO as TypeModal,
				closeLabel: t('close')
			}}
			opened={opened}
			setOpened={onClose}
			allowedUserTypes={[]}
			onCloseModal={onClose}
			additionalFooterChildren={<EvaluationFormLayoutPreviewFooter onPrint={handlePrint} />}
		>
			<KbDynamicHtml
				template={content}
				variables={evaluationFormLayoutVariables}
				px={{base: 'sm', md: 'xl'}}
				ref={contentRef}
			/>
		</KbModal>
	);
};
