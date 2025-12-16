import React from 'react';
import {Stack, Text, Flex, Box} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {SurveyBuilderThemePreviewButtonsGroup} from '@settings/_lib/components/survey-builder/themes/survey-builder-preview-modal/survey-builder-theme-preview-buttons-group';
import {SurveyBuilderThemePreviewRadioGroup} from '@settings/_lib/components/survey-builder/themes/survey-builder-preview-modal/survey-builder-theme-preview-radio-group';
import {KbText} from '@bloovo/web-core/inputs';
import {ISurveyBuilderThemePreviewQuestionProps} from '@settings/_lib/models/survey-builder-themes.interface';

export const SurveyBuilderThemePreviewFreeQuestion = ({
	criterion,
	isRadio,
	index,
	markingCriteria
}: ISurveyBuilderThemePreviewQuestionProps): React.ReactElement => {
	const t = useTranslations('survey_builder');
	const hasMarkingCriteria = markingCriteria.length > 0;
	const GroupComponent = isRadio ? SurveyBuilderThemePreviewButtonsGroup : SurveyBuilderThemePreviewRadioGroup;
	const markingOptions = markingCriteria.map((mc) => mc.name);

	if (!criterion.display_name) {
		return (
			<Stack gap="xs">
				<Flex align="center" gap="md" mb="xs">
					<Text size="sm" fw={500}>
						{t('question')} {index + 1}-
					</Text>
					<Box flex={1}>
						<KbText schema={{name: 'question', size: 'md'}} value="" />
					</Box>
				</Flex>
				{hasMarkingCriteria && <GroupComponent options={markingOptions} />}
			</Stack>
		);
	}

	return (
		<Stack gap="xs">
			<Text size="sm" fw={500}>
				{criterion.display_name}
			</Text>
			{hasMarkingCriteria && <GroupComponent options={markingOptions} />}
		</Stack>
	);
};
