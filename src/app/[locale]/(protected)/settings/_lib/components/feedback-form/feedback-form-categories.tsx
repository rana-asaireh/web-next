import React from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {Box, Divider, Stack, Text} from '@mantine/core';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {getCategoryCommentSchema} from '@settings/_lib/utils/feedback-form.schema';
import {IFeedbackFormCategoriesProps} from '@settings/_lib/models/feedback-form.interface';
import {QUESTION_TYPE_COMPONENTS} from '@settings/_lib/constants/feedback-form.constant';
import {KbProtected} from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {ConvertedWeight} from '@settings/_lib/components/evaluation-form/converted-weight';

export const FeedbackFormCategories: React.FC<IFeedbackFormCategoriesProps> = ({
	categories,
	markingCriteria,
	isPreviewMode = false,
	isScoreShown = true
}) => {
	const t = useTranslations('survey_builder');
	const locale = useLocale();

	const weightedOptions = markingCriteria.map(({name, value}, index) => ({
		label: (
			<Text>
				{name}
				<KbProtected isVisible={isScoreShown}>
					<ConvertedWeight weight={value!} />
				</KbProtected>
			</Text>
		),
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
						<KbProtected isVisible={isScoreShown}>
							<ConvertedWeight textSchema={{fz: 'h4'}} weight={category.weight!} />
						</KbProtected>
					</Text>
					<Stack gap="md">
						{category.criteria?.map(({display_name, type, weight, optional}, criteriaIndex) => {
							const QuestionComponent =
								QUESTION_TYPE_COMPONENTS[type as keyof typeof QUESTION_TYPE_COMPONENTS];

							if (!QuestionComponent) return null;

							return (
								<QuestionComponent
									key={`criteria-${criteriaIndex}`}
									categoryIndex={categoryIndex}
									criteriaIndex={criteriaIndex}
									displayName={display_name}
									isScoreShown={isScoreShown}
									options={weightedOptions}
									isPreviewMode={isPreviewMode}
									weight={weight}
									required={!optional}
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
