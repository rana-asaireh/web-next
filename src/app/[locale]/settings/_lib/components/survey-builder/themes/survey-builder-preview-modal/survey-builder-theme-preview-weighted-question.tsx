import React from 'react';
import {Stack, Text} from '@mantine/core';
import {SurveyBuilderThemePreviewButtonsGroup} from '@settings/_lib/components/survey-builder/themes/survey-builder-preview-modal/survey-builder-theme-preview-buttons-group';
import {SurveyBuilderThemePreviewRadioGroup} from '@settings/_lib/components/survey-builder/themes/survey-builder-preview-modal/survey-builder-theme-preview-radio-group';
import {ISurveyBuilderThemePreviewQuestionProps} from '@settings/_lib/models/survey-builder-themes.interface';

export const SurveyBuilderThemePreviewWeightedQuestion = ({
	criterion,
	isRadio,
	markingCriteria,
	isPreviewMode
}: ISurveyBuilderThemePreviewQuestionProps): React.ReactElement => {
	const hasDisplayName = Boolean(criterion.display_name);
	const hasMarkingCriteria = markingCriteria.length > 0;
	const GroupComponent = isRadio ? SurveyBuilderThemePreviewButtonsGroup : SurveyBuilderThemePreviewRadioGroup;
	const markingOptions = markingCriteria.map((mc) => mc.name);

	return (
		<Stack gap="xs" className="criterion weighted_question">
			{hasDisplayName && (
				<Text size="lg" fw={500}>
					{criterion.display_name}
				</Text>
			)}
			{hasMarkingCriteria && <GroupComponent options={markingOptions} isPreviewMode={isPreviewMode} />}
		</Stack>
	);
};
