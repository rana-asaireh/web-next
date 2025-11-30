import React from 'react';
import {ISurveyBuilderListPreviewCriterionProps} from '@settings/_lib/models/survey-builder-list.interface';
import {SURVEY_BUILDER_LIST_PREVIEW_CRITERION_RENDERERS} from '@settings/_lib/constants/survey-builder-list.constant';

/**
 * Displays a single criterion based on its type using strategy pattern.
 * The renderer map is defined inside the component for encapsulation.
 */
export const SurveyBuilderListPreviewCriterion: React.FC<
	ISurveyBuilderListPreviewCriterionProps
> = (props) => {
	const {criterion} = props;

	const Renderer =
		SURVEY_BUILDER_LIST_PREVIEW_CRITERION_RENDERERS[criterion.type];

	return Renderer ? <Renderer {...props} /> : null;
};
