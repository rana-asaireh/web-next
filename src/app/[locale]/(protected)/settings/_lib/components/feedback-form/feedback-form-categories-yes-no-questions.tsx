import React from 'react';
import {useTranslations} from 'next-intl';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {getCriteriaOptions, getCriteriaYesNoQuestionOptions} from '@settings/_lib/utils/feedback-form.schema';
import {IFeedBackCriteriaProps} from '@settings/_lib/models/feedback-form.interface';

export const FeedbackFormCategoriesYesNoQuestions: React.FC<IFeedBackCriteriaProps> = ({
	categoryIndex,
	criteriaIndex,
	displayName,
	required,
	isPreviewMode = false
}) => {
	const t = useTranslations('survey_builder');
	const options = getCriteriaYesNoQuestionOptions({t});

	return (
		<KbInputsRenderer
			inputSchema={getCriteriaOptions({
				label: displayName,
				categoryIndex,
				criteriaIndex,
				disabled: isPreviewMode,
				options,
				required
			})}
		/>
	);
};
