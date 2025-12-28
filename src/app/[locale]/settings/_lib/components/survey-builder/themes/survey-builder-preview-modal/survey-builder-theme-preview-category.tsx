import React from 'react';
import {Divider, Flex, Stack, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {SurveyBuilderThemePreviewQuestion} from '@settings/_lib/components/survey-builder/themes/survey-builder-preview-modal/survey-builder-theme-preview-question';
import {SurveyBuilderThemePreviewComments} from '@settings/_lib/components/survey-builder/themes/survey-builder-preview-modal/survey-builder-theme-preview-comments';
import {useSurveyBuilderThemeModal} from '@settings/_lib/hooks/survey-builder/themes/use-survey-builder-theme-modal';
import {ISurveyBuilderThemePreviewCategoryProps} from '@settings/_lib/models/survey-builder-themes.interface';
import {SURVEY_QUESTION_TYPES} from '@settings/_lib/utils/survey-builder/theme/survey-builder-theme-schema';

export const SurveyBuilderThemePreviewCategory = ({
	category,
	isRadio,
	isPreviewMode
}: ISurveyBuilderThemePreviewCategoryProps): React.ReactElement => {
	const t = useTranslations('survey_builder');
	const {markingCriteria} = useSurveyBuilderThemeModal();
	const {criteria} = category;
	const isYesOrNoQuestion = criteria.every((criterion) => criterion.type === SURVEY_QUESTION_TYPES.YES_NO_QUESTION);
	const shouldShowMarkingCriteria = !isRadio && !isYesOrNoQuestion;

	return (
		<Stack gap="md" className="evaluation-category">
			{/* Category Header */}
			<Flex align="center" gap="md" className="evaluation-category-header">
				<Flex align="center" justify="center">
					<Text ta="center" size="24px" my="sm" fw={500}>
						{category.name}
					</Text>
				</Flex>
				{shouldShowMarkingCriteria && (
					<Flex direction="row" gap="xs" justify="space-around" flex={1} className="criteria-header">
						{markingCriteria.map((criteria) => (
							<Text key={criteria.name} size="md">
								{criteria.name}
							</Text>
						))}
					</Flex>
				)}
			</Flex>

			{/* Questions in this category */}
			<Stack gap="sm">
				{criteria?.map((criterion, criterionIndex) => (
					<SurveyBuilderThemePreviewQuestion
						key={criterion._id || criterionIndex}
						criterion={criterion}
						markingCriteria={markingCriteria}
						isRadio={isRadio}
						index={criterionIndex}
						isPreviewMode={isPreviewMode}
					/>
				))}
			</Stack>
			<SurveyBuilderThemePreviewComments title={t('comments')} isPreviewMode={isPreviewMode} />

			<Divider />
		</Stack>
	);
};
