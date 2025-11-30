import React from 'react';
import {Card, Divider, Group, Stack, Text} from '@mantine/core';
import {useLocale, useTranslations} from 'next-intl';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {ISurveyBuilderListPreviewCategoryProps} from '@settings/_lib/models/survey-builder-list.interface';
import {SurveyBuilderListPreviewCriterion} from './survey-builder-list-preview-criterion';
import {getFieldTranslation} from '@bloovo/web-core/utils';

/**
 * Displays a single category with its criteria.
 */
export const SurveyBuilderListPreviewCategory: React.FC<
	ISurveyBuilderListPreviewCategoryProps
> = ({category, markingCriteria}) => {
	const t = useTranslations('survey_builder_list');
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
				{category?.criteria?.map((criterion) => (
					<SurveyBuilderListPreviewCriterion
						key={criterion._id}
						criterion={criterion}
						markingCriteria={markingCriteria}
					/>
				))}
			</Stack>
		</Card>
	);
};
