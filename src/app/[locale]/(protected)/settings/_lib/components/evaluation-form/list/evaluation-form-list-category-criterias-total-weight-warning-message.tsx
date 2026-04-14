import React, {ReactNode} from 'react';
import {useTranslations} from 'next-intl';
import {useFormContext, useWatch} from 'react-hook-form';
import {useEvaluationFormListFormValidation} from '@settings/_lib/hooks/evaluation-form/use-evaluation-form-list-form-validation';
import {Text} from '@mantine/core';

const EvaluationFormListCategoryCriteriasTotalWeightWarningMessage = ({
	categoryKey
}: {
	categoryKey: string;
}): ReactNode => {
	const t = useTranslations('evaluation_form');
	const {validateCategoryInnerCriteriaWeights} = useEvaluationFormListFormValidation();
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

export default EvaluationFormListCategoryCriteriasTotalWeightWarningMessage;
