'use client';

import React, {useRef} from 'react';
import {useForm, FormProvider} from 'react-hook-form';
import {KbLogo} from '@core-adapter/_lib/components/kb-logo/kb-logo';
import {FeedBackForm} from '@settings/_lib/components/feedback-form/feedback-form';

import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {printDomElement} from '@bloovo/web-core/utils';
import {
	sampleEvaluationFormCategories,
	sampleEvaluationFormMarkingCriteria,
	sampleEvaluationFormRecommendationOptions,
	sampleEvaluationFormTitle
} from '@settings/_lib/constants/evaluation-form.constant';
import {IUseEvaluationFormLayoutPreview} from '@settings/_lib/models/evaluation-form-layouts-interface';

export const useEvaluationFormLayoutPreview = (): IUseEvaluationFormLayoutPreview => {
	const methods = useForm();
	const {settings} = useWebsiteSettings();
	const contentRef = useRef<HTMLDivElement>(null);

	const handlePrint = () => {
		printDomElement({
			element: contentRef.current,
			bodyPrintClassName: 'bg-white'
		});
	};

	const evaluationFormLayoutVariables = {
		logo: <KbLogo />,
		content: (
			<FormProvider {...methods}>
				<FeedBackForm
					categories={sampleEvaluationFormCategories}
					markingCriteria={sampleEvaluationFormMarkingCriteria}
					recommendationOptions={sampleEvaluationFormRecommendationOptions}
					title={sampleEvaluationFormTitle}
					isPreviewMode
					canShowScore={!settings?.hide_evaluation_question_weight}
					isInterviwerInformationShown={true}
				/>
			</FormProvider>
		)
	};

	return {
		evaluationFormLayoutVariables,
		contentRef,
		handlePrint
	};
};
