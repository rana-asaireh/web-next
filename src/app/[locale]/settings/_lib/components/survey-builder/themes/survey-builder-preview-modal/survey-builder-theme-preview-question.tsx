import React from 'react';
import {Stack, Text, Flex, Box} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {SURVEY_QUESTION_TYPES} from '@/app/[locale]/settings/_lib/utils/survey-builder/theme/survey-builder-theme-schema';
import {SurveyBuilderThemePreviewButtonGroup} from '@settings/_lib/components/survey-builder/themes/survey-builder-preview-modal/survey-builder-theme-preview-button-group';
import {SurveyBuilderThemePreviewRadioGroup} from '@settings/_lib/components/survey-builder/themes/survey-builder-preview-modal/survey-builder-theme-preview-radio-group';
import {useSurveyBuilderThemeModal} from '@settings/_lib/hooks/survey-builder/themes/use-survey-builder-theme-modal';
import {KbText} from '@bloovo/web-core/inputs';
import {ISurveyBuilderThemePreviewQuestionProps} from '@settings/_lib/models/survey-builder.interface';

export const SurveyBuilderThemePreviewQuestion = ({
	criterion,
	isRadio,
	index
}: ISurveyBuilderThemePreviewQuestionProps): React.ReactElement | null => {
	const t = useTranslations('survey_builder');
	const {markingCriteria} = useSurveyBuilderThemeModal();
	const hasDisplayName = Boolean(criterion.display_name);
	const hasMarkingCriteria = markingCriteria.length > 0;
	const isFreeQuestion = criterion.type === SURVEY_QUESTION_TYPES.FREE_QUESTION;
	const isWeightedQuestion = criterion.type === SURVEY_QUESTION_TYPES.WEIGHTED_QUESTION;
	const isYesNoQuestion = criterion.type === SURVEY_QUESTION_TYPES.YES_NO_QUESTION;
	const GroupComponent = isRadio ? SurveyBuilderThemePreviewButtonGroup : SurveyBuilderThemePreviewRadioGroup;
	const markingOptions = markingCriteria.map((mc) => mc.name);

	const renderFreeQuestion = () => {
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

	// FREE_QUESTION has its own dedicated layout
	if (isFreeQuestion) {
		return renderFreeQuestion();
	}

	// All other question types share the same layout, only the options change
	return (
		<Stack gap="xs">
			{hasDisplayName && (
				<Text size="sm" fw={500}>
					{criterion.display_name}
				</Text>
			)}

			{isWeightedQuestion && hasMarkingCriteria && <GroupComponent options={markingOptions} />}

			{isYesNoQuestion && <GroupComponent options={[t('yes'), t('no')]} />}
		</Stack>
	);
};
