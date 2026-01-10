import React from 'react';
import {Box, Card, Divider, Group, Stack, Text, Textarea} from '@mantine/core';
import {useLocale, useTranslations} from 'next-intl';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {ISurveyBuilderListPreviewCategoryProps} from '@settings/_lib/models/survey-builder.interface';
import {SurveyBuilderListPreviewCriterionRenderer} from './survey-builder-list-preview-criterion-renderer';
import {getFieldTranslation} from '@bloovo/web-core/utils';

/**
 * Displays a single category with its criteria.
 * Includes category-level comments section matching Angular implementation.
 *
 * @see Angular: standard-survey-form-category.component.html
 */
export const SurveyBuilderListPreviewCategory: React.FC<ISurveyBuilderListPreviewCategoryProps> = ({
	category,
	markingCriteria
}) => {
	const t = useTranslations('survey_builder');
	const locale = useLocale();
	const categoryName = getFieldTranslation({
		field: category,
		translationKey: 'name',
		locale
	});

	return (
		<Card withBorder p="md">
			<Group justify="space-between" mb="sm">
				<Text fw={600} size="lg">
					{categoryName}
				</Text>
				{!!category?.weight && (
					<Text size="sm" c={LAYOUT_COLORS.SUB_HEADING}>
						{t('weight')}: {category.weight}%
					</Text>
				)}
			</Group>
			<Divider mb="md" />
			<Stack gap="md">
				{category?.criteria?.map((criterion, index) => (
					<SurveyBuilderListPreviewCriterionRenderer
						key={criterion._id}
						criterion={criterion}
						markingCriteria={markingCriteria}
						questionIndex={index}
					/>
				))}
			</Stack>

			{/* Category Comments - matches Angular standard-survey-form-category */}
			<Box mt="md">
				<Text fw={600} size="sm" mb="xs">
					{t('comments')}
				</Text>
				<Textarea placeholder={t('enter_comments')} disabled minRows={4} />
			</Box>
		</Card>
	);
};
