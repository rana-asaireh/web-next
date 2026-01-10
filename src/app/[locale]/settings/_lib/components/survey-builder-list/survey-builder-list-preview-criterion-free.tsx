import React from 'react';
import {Box, Group, Radio, Text, TextInput} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {ISurveyBuilderListPreviewCriterionProps} from '@settings/_lib/models/survey-builder.interface';

/**
 * Renders a free question criterion with question number and name input.
 * In preview mode, shows:
 * - Question number label
 * - Text input for question name (disabled in preview)
 * - Radio buttons for marking criteria (disabled in preview)
 *
 * This matches Angular behavior where free questions allow entering
 * a custom question name during survey submission.
 *
 * @see Angular: standard-survey-form-criteria.component.html (lines 8-19)
 */
export const SurveyBuilderListPreviewCriterionFree: React.FC<ISurveyBuilderListPreviewCriterionProps> = ({
	criterion,
	markingCriteria,
	questionIndex = 0
}) => {
	const t = useTranslations('survey_builder');
	const questionNumber = questionIndex + 1;

	return (
		<Box>
			{/* Question label with number - shown when display_name is not set */}
			{!criterion.display_name ? (
				<Group gap="xs" mb="xs" align="center">
					<Text size="sm" c={LAYOUT_COLORS.SUB_HEADING}>
						{t('question')} {questionNumber}-
					</Text>
					<TextInput placeholder={t('enter_question_name')} disabled style={{flex: 1}} />
				</Group>
			) : (
				<Text fw={500} mb="xs">
					{criterion.display_name}
				</Text>
			)}

			{/* Radio buttons for free question rating */}
			<Radio.Group>
				<Group gap="md">
					{markingCriteria?.map(({value, name}) => (
						<Radio key={`free-mc-${value}-${name}`} value={value?.toString()} label={name} disabled />
					))}
				</Group>
			</Radio.Group>
		</Box>
	);
};
