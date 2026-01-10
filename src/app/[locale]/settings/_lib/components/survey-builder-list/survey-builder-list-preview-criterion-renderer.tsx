import React from 'react';
import {Box, Group, Radio, Text, TextInput} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {ISurveyBuilderListPreviewCriterionProps} from '@settings/_lib/models/survey-builder.interface';
import {CRITERIA_TYPES} from '@settings/_lib/constants/survey-builder.constant';

/**
 * Unified renderer for all criterion types (weighted, yes/no, free).
 * Consolidates three separate components into one with conditional rendering.
 *
 * Renders different question types:
 * - Weighted Question: Shows display name with weight percentage and marking criteria radio buttons
 * - Yes/No Question: Shows display name with Yes/No radio buttons
 * - Free Question: Shows question number with text input or display name, with marking criteria
 *
 * @see Angular: standard-survey-form-criteria.component.html
 */
export const SurveyBuilderListPreviewCriterionRenderer: React.FC<ISurveyBuilderListPreviewCriterionProps> = ({
	criterion,
	markingCriteria,
	questionIndex = 0
}) => {
	const t = useTranslations('survey_builder');
	const {type, display_name, weight} = criterion;

	// Determine radio options based on criterion type
	const radioOptions =
		type === CRITERIA_TYPES.YES_OR_NO_QUESTION
			? [
				{value: 'yes', label: t('yes')},
				{value: 'no', label: t('no')}
			]
			: markingCriteria?.map(({value, name}) => ({
				value: value?.toString(),
				label: name
			})) || [];

	// Render question header based on type
	const renderHeader = () => {
		// Free question without display_name: show question number + input
		if (type === CRITERIA_TYPES.FREE_QUESTION && !display_name) {
			return (
				<Group gap="xs" mb="xs" align="center">
					<Text size="sm" c={LAYOUT_COLORS.SUB_HEADING}>
						{t('question')} {questionIndex + 1}-
					</Text>
					<TextInput placeholder={t('enter_question_name')} disabled style={{flex: 1}} />
				</Group>
			);
		}

		// Standard: display name with optional weight
		return (
			<Group justify="space-between" mb="xs">
				<Text fw={500}>{display_name}</Text>
				{type === CRITERIA_TYPES.WEIGHTED_QUESTION && !!weight && (
					<Text size="xs" c={LAYOUT_COLORS.SUB_HEADING}>
						({weight}%)
					</Text>
				)}
			</Group>
		);
	};

	return (
		<Box>
			{renderHeader()}
			<Radio.Group>
				<Group gap="md">
					{radioOptions.map(({value, label}) => (
						<Radio key={`${type}-${value}-${label}`} value={value} label={label} disabled />
					))}
				</Group>
			</Radio.Group>
		</Box>
	);
};
