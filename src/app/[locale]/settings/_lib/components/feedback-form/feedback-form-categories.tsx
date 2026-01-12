import React from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {Box, Divider, Stack, Text} from '@mantine/core';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {getCategoryCommentSchema} from '@settings/_lib/utils/feedback-form.schema';
import {CRITERIA_QUESTION_TYPES} from '@settings/_lib/constants/feedback-form.constant';
import {FeedbackFormCategoriesFreeQuestions} from './feedback-form-categories-free-questions';
import {FeedbackFormCategoriesYesNoQuestions} from './feedback-form-categories-yes-no-questions';
import {FeedbackFormCategoriesWeightedQuestions} from './feedback-form-categories-weighted-questions';
import {IFeedbackFormCategoriesProps} from '@settings/_lib/models/feedback-form.interface';

const QUESTION_TYPE_COMPONENTS = {
	[CRITERIA_QUESTION_TYPES.FREE_QUESTION]: FeedbackFormCategoriesFreeQuestions,
	[CRITERIA_QUESTION_TYPES.YES_OR_NO_QUESTION]: FeedbackFormCategoriesYesNoQuestions,
	[CRITERIA_QUESTION_TYPES.WEIGHTED_QUESTION]: FeedbackFormCategoriesWeightedQuestions
} as const;

export const FeedbackFormCategories: React.FC<IFeedbackFormCategoriesProps> = ({
	categories,
	markingCriteria,
	isPreviewMode = false
}) => {
	const t = useTranslations('survey_builder');
	const locale = useLocale();

	const weightedOptions = markingCriteria.map(({name, value}, index) => ({
		label: name,
		value: value!,
		id: `${value!}-${index}`
	}));

	return (
		<>
			{categories.map((category, categoryIndex) => (
				<Box key={category._id} mt="md">
					<Text fw={600} fz="h4" mb="sm">
						{getFieldTranslation({
							field: category,
							locale
						})}
					</Text>
					<Stack gap="md">
						{category.criteria?.map(({display_name, type}, criteriaIndex) => {
							const QuestionComponent =
								QUESTION_TYPE_COMPONENTS[type as keyof typeof QUESTION_TYPE_COMPONENTS];

							if (!QuestionComponent) return null;

							return (
								<QuestionComponent
									key={`criteria-${criteriaIndex}`}
									categoryIndex={categoryIndex}
									criteriaIndex={criteriaIndex}
									displayName={display_name}
									options={weightedOptions}
									isPreviewMode={isPreviewMode}
								/>
							);
						})}
						<KbInputsRenderer
							inputSchema={getCategoryCommentSchema({
								categoryIndex,
								disabled: isPreviewMode,
								t
							})}
						/>
						<Divider mt="sm" />
					</Stack>
				</Box>
			))}
		</>
	);
};
