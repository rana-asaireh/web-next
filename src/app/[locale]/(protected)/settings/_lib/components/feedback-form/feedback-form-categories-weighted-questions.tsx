import React from 'react';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {IFeedBackCriteriaProps} from '@settings/_lib/models/feedback-form.interface';
import {getCriteriaOptions} from '@settings/_lib/utils/feedback-form.schema';

export const FeedbackFormCategoriesWeightedQuestions: React.FC<IFeedBackCriteriaProps> = ({
	categoryIndex,
	criteriaIndex,
	displayName,
	options,
	isPreviewMode = false,
	isScoreShown = false,
	weight,
	required
}) => {
	return (
		<KbInputsRenderer
			inputSchema={getCriteriaOptions({
				label: displayName,
				categoryIndex,
				criteriaIndex,
				disabled: isPreviewMode,
				options,
				isScoreShown,
				weight,
				required
			})}
		/>
	);
};
