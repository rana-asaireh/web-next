import {InputSchema, KbInputsRenderer} from '@bloovo/web-core/ui';
import {Box, GridCol, Text} from '@mantine/core';
import React, {memo, useMemo} from 'react';
import {useTranslations} from 'next-intl';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {useSurveyBuilderListCriteriaForm} from '@settings/_lib/hooks/survey-builder-list/use-survey-builder-list-criteria-form';
import {ISurveyBuilderListCategoryCriteriaWeightProps} from '@settings/_lib/models/survey-builder-list.interface';
import {getSurveyBuilderCategoryCriteriaSchema} from '@settings/_lib/utils/survey-builder-list.schema';

const SurveyBuilderListCategoryCriteriaWeight: React.FC<ISurveyBuilderListCategoryCriteriaWeightProps> = ({
	categoryKey,
	criteriaIndex
}) => {
	const t = useTranslations('survey_builder');
	const {showWeightField, fieldNames} = useSurveyBuilderListCriteriaForm({
		categoryKey,
		criteriaIndex
	});
	const criteriaWeightSchema = useMemo(() => {
		const schema = getSurveyBuilderCategoryCriteriaSchema({t, isRequired: true});
		const criteriaSchema = schema.children?.[1];

		return {
			...criteriaSchema?.children?.[1],
			name: fieldNames.weight
		} as InputSchema;
	}, [t, fieldNames.weight]);

	return !showWeightField ? null : (
		<GridCol span={{base: 12, md: 3}}>
			<Box>
				<KbInputsRenderer inputSchema={criteriaWeightSchema} />
				<Text fz="sm" c={LAYOUT_COLORS.WARNING_COLOR}>
					{t('inner_weights_should_equal_100')}
				</Text>
			</Box>
		</GridCol>
	);
};

export default memo(SurveyBuilderListCategoryCriteriaWeight);
