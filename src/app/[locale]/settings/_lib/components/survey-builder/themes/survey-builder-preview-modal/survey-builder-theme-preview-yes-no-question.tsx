import React from 'react';
import {Stack, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {SurveyBuilderThemePreviewButtonsGroup} from '@settings/_lib/components/survey-builder/themes/survey-builder-preview-modal/survey-builder-theme-preview-buttons-group';
import {SurveyBuilderThemePreviewRadioGroup} from '@settings/_lib/components/survey-builder/themes/survey-builder-preview-modal/survey-builder-theme-preview-radio-group';
import {ISurveyBuilderThemePreviewQuestionProps} from '@settings/_lib/models/survey-builder-themes.interface';

export const SurveyBuilderThemePreviewYesNoQuestion = ({
	criterion,
	isRadio,
	isPreviewMode
}: ISurveyBuilderThemePreviewQuestionProps): React.ReactElement => {
	const t = useTranslations('survey_builder');
	const hasDisplayName = Boolean(criterion.display_name);
	const GroupComponent = isRadio ? SurveyBuilderThemePreviewButtonsGroup : SurveyBuilderThemePreviewRadioGroup;

	return (
		<Stack gap="xs" className="criterion yes_or_no_question">
			{hasDisplayName && (
				<Text size="lg" fw={500}>
					{criterion.display_name}
				</Text>
			)}
			<GroupComponent options={[t('yes'), t('no')]} isPreviewMode={isPreviewMode} />
		</Stack>
	);
};
