import React from 'react';
import {Card, Group, Radio, Stack, Text, Textarea, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {ISurveyBuilderListPreviewProps} from '@settings/_lib/models/survey-builder.interface';
import {SurveyBuilderListPreviewMarkingCriteriaHeader} from './survey-builder-list-preview-marking-criteria-header';
import {SurveyBuilderListPreviewCategory} from './survey-builder-list-preview-category';

/**
 * Preview content component for survey builder.
 * Displays a read-only preview of the survey form.
 * This is the main component that composes all preview sub-components.
 */
export const SurveyBuilderListPreview: React.FC<ISurveyBuilderListPreviewProps> = ({
	categories,
	markingCriteria,
	recommendationOptions,
	surveyName
}) => {
	const t = useTranslations('survey_builder');

	return (
		<Stack gap="lg">
			{/* Survey Name */}
			{surveyName && (
				<Title order={3} ta="center">
					{surveyName}
				</Title>
			)}

			{/* Marking Criteria Header */}
			{!!markingCriteria?.length && (
				<SurveyBuilderListPreviewMarkingCriteriaHeader markingCriteria={markingCriteria} />
			)}

			{/* Categories */}
			{categories.map((category) => (
				<SurveyBuilderListPreviewCategory
					key={category._id}
					category={category}
					markingCriteria={markingCriteria}
				/>
			))}

			{/* General Comments - Inlined */}
			<Card withBorder p="md">
				<Group gap="xs" mb="xs">
					<Text fw={600}>{t('general_comments')}</Text>
					<Text size="sm" c={LAYOUT_COLORS.SUB_HEADING}>
						{t('justification')}
					</Text>
				</Group>
				<Textarea placeholder={t('enter_comments')} disabled minRows={4} />
			</Card>

			{/* Recommendation Options - Inlined */}
			{!!recommendationOptions?.length && (
				<Card withBorder p="md">
					<Text fw={600} mb="sm">
						{t('recommendation')}
					</Text>
					<Radio.Group>
						<Stack gap="sm">
							{recommendationOptions.map((option, index) => (
								<Radio
									key={`${index}-${option.name}`}
									value={option.name}
									label={option.name}
									disabled
								/>
							))}
						</Stack>
					</Radio.Group>
				</Card>
			)}
		</Stack>
	);
};
