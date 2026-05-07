'use client';

import {useRef} from 'react';
import {useForm, FormProvider} from 'react-hook-form';
import {Center} from '@mantine/core';
import {KbLogo} from '@core-adapter/_lib/components/kb-logo/kb-logo';
import {FeedBackForm} from '@settings/_lib/components/feedback-form/feedback-form';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {printDomElement} from '@bloovo/web-core/utils';
import {IEvaluationForm, IUseEvaluationFormLayoutPreview} from '@settings/_lib/models/evaluation-form.interface';

export const useEvaluationFormPreview = ({
	evaluationFormData
}: {
	evaluationFormData: IEvaluationForm;
}): IUseEvaluationFormLayoutPreview => {
	const methods = useForm();
	const {settings} = useWebsiteSettings();
	const contentRef = useRef<HTMLDivElement>(null);

	const handlePrint = () => {
		printDomElement({
			element: contentRef.current
		});
	};

	const {
		categories,
		evaluation_marking_criteria: markingCriteria,
		recommendation_options: recommendationOptions,
		name: title
	} = evaluationFormData;

	const evaluationFormLayoutVariables = {
		logo: (
			<Center
				w="100%"
				py="md"
				style={{
					borderTop: '1px solid var(--mantine-color-gray-2)',
					borderBottom: '1px solid var(--mantine-color-gray-2)'
				}}
			>
				<KbLogo />
			</Center>
		),
		content: (
			<FormProvider {...methods}>
				<FeedBackForm
					categories={categories}
					markingCriteria={markingCriteria}
					recommendationOptions={recommendationOptions}
					title={title}
					isPreviewMode
					isScoreShown={!settings?.hide_evaluation_question_weight}
					isInterviwerInformationShown={true}
				/>
			</FormProvider>
		),
		company_name: settings?.company_name || ''
	};

	return {
		evaluationFormLayoutVariables,
		contentRef,
		handlePrint
	};
};
