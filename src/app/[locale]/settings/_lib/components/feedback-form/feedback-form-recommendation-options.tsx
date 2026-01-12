import React from 'react';
import {useTranslations} from 'next-intl';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {getFeedbackFormRecommendationOptionsSchema} from '@settings/_lib/utils/feedback-form.schema';
import {IFeedbackFormRecommendationOptionsProps} from '@settings/_lib/models/feedback-form.interface';

export const FeedbackFormRecommendationOptions: React.FC<IFeedbackFormRecommendationOptionsProps> = ({
	recommendationOptions,
	isPreviewMode = false
}) => {
	const t = useTranslations('survey_builder');

	if (recommendationOptions.length === 0) {
		return null;
	}

	const options = recommendationOptions.map(({name}, index) => ({
		label: name,
		value: name,
		id: `${name}-${index}`
	}));

	return (
		<KbInputsRenderer
			inputSchema={getFeedbackFormRecommendationOptionsSchema({
				t,
				options,
				disabled: isPreviewMode
			})}
		/>
	);
};
