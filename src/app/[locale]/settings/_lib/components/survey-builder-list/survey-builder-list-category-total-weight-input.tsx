import {InputSchema, KbInputsRenderer} from '@bloovo/web-core/ui';
import {Box, Text} from '@mantine/core';
import React, {memo, useMemo} from 'react';
import {useTranslations} from 'next-intl';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {getSurveyBuilderCategoryCriteriaSchema} from '@settings/_lib/utils/survey-builder-list.schema';
import {ISurveyBuilderListCategoryTotalWeightInputProps} from '@settings/_lib/models/survey-builder.interface';

const SurveyBuilderListCategoryTotalWeightInput: React.FC<ISurveyBuilderListCategoryTotalWeightInputProps> = ({
	categoryKey
}) => {
	const t = useTranslations('survey_builder');

	const weightInputSchema = useMemo(() => {
		const baseSchema = getSurveyBuilderCategoryCriteriaSchema({t});

		return {
			...baseSchema.children?.[0],
			name: `${categoryKey}.weight`
		} as InputSchema;
	}, [t, categoryKey]);

	return (
		<Box>
			<KbInputsRenderer inputSchema={weightInputSchema} />
			<Text fz="sm" c={LAYOUT_COLORS.WARNING_COLOR}>
				{t('weight_description')}
			</Text>
		</Box>
	);
};

export default memo(SurveyBuilderListCategoryTotalWeightInput);
