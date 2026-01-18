import React, {ReactNode} from 'react';
import {useTranslations} from 'next-intl';
import {useFormContext, useWatch} from 'react-hook-form';
import {useSurveyBuilderListFormValidation} from '@settings/_lib/hooks/survey-builder-list/use-survey-builder-list-form-validation';
import {Text} from '@mantine/core';

const SurveyBuilderListCategoryCriteriasTotalWeightWarningMessage = ({
	categoryKey
}: {
	categoryKey: string;
}): ReactNode => {
	const t = useTranslations('survey_builder');
	const {validateCategoryInnerCriteriaWeights} = useSurveyBuilderListFormValidation();
	const {getValues} = useFormContext();
	const criterias = useWatch({
		name: `${categoryKey}.criteria`
	});

	const categoryValue = {
		...getValues(categoryKey),
		criteria: criterias
	};

	const isValidInnerWeights = validateCategoryInnerCriteriaWeights([{...categoryValue}], false);

	return (
		!isValidInnerWeights && (
			<Text mt="md" fz="sm" c="warning">
				{t('inner_weights_should_equal_100')}
			</Text>
		)
	);
};

export default SurveyBuilderListCategoryCriteriasTotalWeightWarningMessage;
