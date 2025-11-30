import {InputSchema, KbInputsRenderer} from '@bloovo/web-core/ui';
import {Box, GridCol, Text} from '@mantine/core';
import React, {memo, useMemo} from 'react';
import {useTranslations} from 'next-intl';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {getSurveyBuilderCategoryCriteriaSchema} from '@settings/_lib/utils/survey-builder-list.schema';
import {ISurveyBuilderListCategoryTotalWeightInputProps} from '@settings/_lib/models/survey-builder-list.interface';

const SurveyBuilderListCategoryTotalWeightInput: React.FC<
	ISurveyBuilderListCategoryTotalWeightInputProps
> = ({categoryKey}) => {
	const t = useTranslations('survey_builder_list');

	const weightInputSchema = useMemo(() => {
		const baseSchema = getSurveyBuilderCategoryCriteriaSchema({t});

		return {
			...baseSchema.children?.[0],
			name: `${categoryKey}.weight`
		} as InputSchema;
	}, [t, categoryKey]);

	return (
		<GridCol span={{base: 12, md: 6, lg: 4}}>
			<Box>
				<KbInputsRenderer inputSchema={weightInputSchema} />
				<Text fz="sm" c={LAYOUT_COLORS.WARNING_COLOR}>
					{t('weight_description')}
				</Text>
			</Box>
		</GridCol>
	);
};

export default memo(SurveyBuilderListCategoryTotalWeightInput);
