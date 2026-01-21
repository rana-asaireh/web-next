'use client';

import React from 'react';
import {useTranslations} from 'next-intl';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {KbDynamicHtml, MODAL_TYPE, TypeModal} from '@bloovo/web-core/ui';
import {useEvaluationFormPreview} from '@settings/_lib/hooks/evaluation-form/use-evaluation-form-preview';
import {IEvaluationForm, IEvaluationFormPreviewModalProps} from '@settings/_lib/models/evaluation-form.interface';
import {
	sampleEvaluationFormCategories,
	sampleEvaluationFormMarkingCriteria,
	sampleEvaluationFormRecommendationOptions,
	sampleEvaluationFormTitle
} from '@settings/_lib/constants/evaluation-form.constant';
import {Box} from '@mantine/core';
import {EvaluationFormPreviewFooter} from '@settings/_lib/components/evaluation-form/evaluation-form-preview-footer';
import {FeedBackForm} from '@settings/_lib/components/feedback-form/feedback-form';

export const EvaluationFormPreviewModal = ({
	opened,
	onClose,
	content,
	evaluationFormData = {
		categories: sampleEvaluationFormCategories,
		name: sampleEvaluationFormTitle,
		evaluation_marking_criteria: sampleEvaluationFormMarkingCriteria,
		recommendation_options: sampleEvaluationFormRecommendationOptions
	} as IEvaluationForm
}: IEvaluationFormPreviewModalProps): React.ReactElement => {
	const t = useTranslations('evaluation_form');
	const {evaluationFormLayoutVariables, contentRef, handlePrint} = useEvaluationFormPreview({
		evaluationFormData
	});
	const {name: surveyName, categories, evaluation_marking_criteria, recommendation_options} = evaluationFormData;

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
			onCloseModal={onClose}
			additionalFooterChildren={<EvaluationFormPreviewFooter onPrint={handlePrint} />}
		>
			{content ? (
				<Box ref={contentRef}>
					<KbDynamicHtml
						template={content}
						variables={evaluationFormLayoutVariables}
						px={{base: 'sm', md: 'xl'}}
					/>
				</Box>
			) : (
				<Box ref={contentRef}>
					<FeedBackForm
						categories={categories}
						markingCriteria={evaluation_marking_criteria}
						recommendationOptions={recommendation_options}
						title={surveyName}
						isPreviewMode
					/>
				</Box>
			)}
		</KbModal>
	);
};
