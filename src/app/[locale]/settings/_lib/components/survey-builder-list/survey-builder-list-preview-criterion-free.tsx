import React from 'react';
import {Box, Text, Textarea} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {ISurveyBuilderListPreviewCriterionProps} from '@settings/_lib/models/survey-builder-list.interface';

/**
 * Renders a free question criterion with a text area.
 */
export const SurveyBuilderListPreviewCriterionFree: React.FC<
	ISurveyBuilderListPreviewCriterionProps
> = () => {
	const t = useTranslations('survey_builder_list');

	return (
		<Box>
			<Text fw={500} mb="xs">
				{t('free_question')}
			</Text>
			<Textarea placeholder={t('enter_answer')} disabled minRows={3} />
		</Box>
	);
};
