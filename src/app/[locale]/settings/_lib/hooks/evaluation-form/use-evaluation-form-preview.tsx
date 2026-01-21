'use client';

import {useRef} from 'react';
import {useForm, FormProvider} from 'react-hook-form';
import {KbLogo} from '@core-adapter/_lib/components/kb-logo/kb-logo';
import {FeedBackForm} from '@settings/_lib/components/feedback-form/feedback-form';

import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {printDomElement} from '@bloovo/web-core/utils';

import {
	IEvaluationForm,
	IUseEvaluationFormLayoutPreview
} from '@/app/[locale]/settings/_lib/models/evaluation-form.interface';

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

	const evaluationFormLayoutVariables = {
		logo: <KbLogo />,
		content: (
			<FormProvider {...methods}>
				<FeedBackForm
					categories={evaluationFormData.categories}
					markingCriteria={evaluationFormData.evaluation_marking_criteria}
					recommendationOptions={evaluationFormData.recommendation_options}
					title={evaluationFormData.name}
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
