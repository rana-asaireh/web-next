import React from 'react';
import {useTranslations} from 'next-intl';
import {Box, Flex, Text} from '@mantine/core';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {
	getCriteriaFreeTextTypeQuestionTextSchmema,
	getCriteriaOptions
} from '@settings/_lib/utils/feedback-form.schema';
import {IFeedBackCriteriaProps} from '@settings/_lib/models/feedback-form.interface';

export const FeedbackFormCategoriesFreeQuestions: React.FC<IFeedBackCriteriaProps> = ({
	categoryIndex,
	criteriaIndex,
	displayName,
	options,
	isPreviewMode = false
}) => {
	const t = useTranslations('survey_builder');

	return (
		<>
			<Flex align="baseline">
				<Text fz="h5" fw={500}>
					{t('question_number', {number: criteriaIndex + 1})}-
				</Text>
				<Box flex={2}>
					<KbInputsRenderer
						inputSchema={getCriteriaFreeTextTypeQuestionTextSchmema({
							categoryIndex,
							criteriaIndex,
							disabled: isPreviewMode
						})}
					/>
				</Box>
			</Flex>
			<KbInputsRenderer
				inputSchema={getCriteriaOptions({
					label: displayName,
					categoryIndex,
					criteriaIndex,
					disabled: isPreviewMode,
					options
				})}
			/>
		</>
	);
};
