import React from 'react';
import {SURVEY_QUESTION_TYPES} from '@settings/_lib/utils/survey-builder/theme/survey-builder-theme-schema';
import {SurveyBuilderThemePreviewFreeQuestion} from '@settings/_lib/components/survey-builder/themes/survey-builder-preview-modal/survey-builder-theme-preview-free-question';
import {SurveyBuilderThemePreviewWeightedQuestion} from '@settings/_lib/components/survey-builder/themes/survey-builder-preview-modal/survey-builder-theme-preview-weighted-question';
import {SurveyBuilderThemePreviewYesNoQuestion} from '@settings/_lib/components/survey-builder/themes/survey-builder-preview-modal/survey-builder-theme-preview-yes-no-question';
import {ISurveyBuilderThemePreviewQuestionProps} from '@settings/_lib/models/survey-builder-themes.interface';

export const SurveyBuilderThemePreviewQuestion = ({
	criterion,
	isRadio,
	index,
	markingCriteria,
	isPreviewMode
}: ISurveyBuilderThemePreviewQuestionProps): React.ReactElement | null => {
	switch (criterion.type) {
		case SURVEY_QUESTION_TYPES.FREE_QUESTION:
			return (
				<SurveyBuilderThemePreviewFreeQuestion
					criterion={criterion}
					isRadio={isRadio}
					index={index}
					markingCriteria={markingCriteria}
					isPreviewMode={isPreviewMode}
				/>
			);

		case SURVEY_QUESTION_TYPES.WEIGHTED_QUESTION:
			return (
				<SurveyBuilderThemePreviewWeightedQuestion
					criterion={criterion}
					isRadio={isRadio}
					index={index}
					markingCriteria={markingCriteria}
					isPreviewMode={isPreviewMode}
				/>
			);

		case SURVEY_QUESTION_TYPES.YES_NO_QUESTION:
			return (
				<SurveyBuilderThemePreviewYesNoQuestion
					criterion={criterion}
					isRadio={isRadio}
					index={index}
					markingCriteria={markingCriteria}
					isPreviewMode={isPreviewMode}
				/>
			);

		default:
			return null;
	}
};
