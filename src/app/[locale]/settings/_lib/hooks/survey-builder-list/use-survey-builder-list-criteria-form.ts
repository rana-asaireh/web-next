import {useEffect, useMemo} from 'react';
import {useFormContext, useWatch} from 'react-hook-form';
import {
	IUseSurveyBuilderListCriteriaFormParams,
	IUseSurveyBuilderListCriteriaFormReturn
} from '@settings/_lib/models/survey-builder-list.interface';
import {CRITERIA_TYPES} from '@settings/_lib/constants/survey-builder-list.constant';

export const useSurveyBuilderListCriteriaForm = ({
	categoryKey,
	criteriaIndex
}: IUseSurveyBuilderListCriteriaFormParams): IUseSurveyBuilderListCriteriaFormReturn => {
	const {setValue, control} = useFormContext();
	const fieldNames = useMemo(
		() => ({
			type: `${categoryKey}.criteria.${criteriaIndex}.type`,
			weight: `${categoryKey}.criteria.${criteriaIndex}.weight`,
			displayName: `${categoryKey}.criteria.${criteriaIndex}.display_name`
		}),
		[categoryKey, criteriaIndex]
	);

	const criteriaType = useWatch({control, name: fieldNames.type});

	const showNameField = criteriaType !== CRITERIA_TYPES.FREE_QUESTION;
	const showWeightField =
		criteriaType !== CRITERIA_TYPES.YES_OR_NO_QUESTION &&
		criteriaType !== CRITERIA_TYPES.FREE_QUESTION;

	// Clear hidden field values when type changes
	useEffect(() => {
		if (!showWeightField) {
			setValue(fieldNames.weight, '');
		}
		if (!showNameField) {
			setValue(fieldNames.displayName, '');
		}
	}, [showWeightField, showNameField, fieldNames, setValue]);

	return {
		showNameField,
		showWeightField,
		fieldNames
	};
};
