import React from 'react';
import {Stack, Title} from '@mantine/core';
import {ISurveyBuilderListPreviewProps} from '@settings/_lib/models/survey-builder-list.interface';
import {SurveyBuilderListPreviewMarkingCriteriaHeader} from './survey-builder-list-preview-marking-criteria-header';
import {SurveyBuilderListPreviewCategory} from './survey-builder-list-preview-category';
import {SurveyBuilderListPreviewGeneralComments} from './survey-builder-list-preview-general-comments';
import {SurveyBuilderListPreviewRecommendationOptions} from './survey-builder-list-preview-recommendation-options';

/**
 * Preview content component for survey builder.
 * Displays a read-only preview of the survey form.
 * This is the main component that composes all preview sub-components.
 */
export const SurveyBuilderListPreview: React.FC<
	ISurveyBuilderListPreviewProps
> = ({categories, markingCriteria, recommendationOptions, surveyName}) => {
	return (
		<Stack gap="lg" id="survey-preview-content">
			{/* Survey Name */}
			{surveyName && (
				<Title order={3} ta="center">
					{surveyName}
				</Title>
			)}

			{/* Marking Criteria Header */}
			{!!markingCriteria?.length && (
				<SurveyBuilderListPreviewMarkingCriteriaHeader
					markingCriteria={markingCriteria}
				/>
			)}

			{/* Categories */}
			{categories.map((category) => (
				<SurveyBuilderListPreviewCategory
					key={category._id}
					category={category}
					markingCriteria={markingCriteria}
				/>
			))}

			{/* General Comments */}
			<SurveyBuilderListPreviewGeneralComments />

			{/* Recommendation Options */}
			{!!recommendationOptions?.length && (
				<SurveyBuilderListPreviewRecommendationOptions
					recommendationOptions={recommendationOptions}
				/>
			)}
		</Stack>
	);
};
