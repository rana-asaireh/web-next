import React from 'react';
import {Badge, Box, Group, Text, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {ISurveyBuilderListPreviewMarkingCriteriaHeaderProps} from '@settings/_lib/models/survey-builder.interface';

/**
 * Displays the rating scale header with marking criteria as badges.
 * Matches Angular's standard-survey-form-head component design.
 *
 * @see Angular: standard-survey-form-head.component.html
 */
export const SurveyBuilderListPreviewMarkingCriteriaHeader: React.FC<
	ISurveyBuilderListPreviewMarkingCriteriaHeaderProps
> = ({markingCriteria}) => {
	const t = useTranslations('survey_builder');

	return (
		<Box ta="center">
			{/* Rating Scale Title */}
			<Title order={4} mb="md">
				{t('rating_scale')}
			</Title>

			{/* Marking Criteria Badges - horizontal row like Angular */}
			<Group justify="center" gap="sm">
				{markingCriteria.map((criterion, index) => (
					<Badge
						key={index}
						size="lg"
						radius="md"
						variant="filled"
						style={{
							flex: 1,
							maxWidth: '150px',
							padding: '12px 16px',
							opacity: 0.85
						}}
					>
						<Text size="sm" fw={500} c="white">
							{criterion.name}
						</Text>
					</Badge>
				))}
			</Group>
		</Box>
	);
};
