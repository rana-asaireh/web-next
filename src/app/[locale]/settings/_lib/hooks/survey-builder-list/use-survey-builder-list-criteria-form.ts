import {useEffect, useMemo} from 'react';
import {useFormContext, useWatch} from 'react-hook-form';
import {
	IUseSurveyBuilderListCriteriaFormParams,
	IUseSurveyBuilderListCriteriaFormReturn
} from '../../models/survey-builder-list.interface';
import {CRITERIA_TYPES} from '../../constants/survey-builder-list.constant';

export const useSurveyBuilderListCriteriaForm = ({
	categoryKey,
	criteriaIndex
}: IUseSurveyBuilderListCriteriaFormParams): IUseSurveyBuilderListCriteriaFormReturn => {
	const {setValue} = useFormContext();

	const fieldNames = useMemo(
		() => ({
			type: `${categoryKey}.criteria.${criteriaIndex}.type`,
			weight: `${categoryKey}.criteria.${criteriaIndex}.weight`,
			displayName: `${categoryKey}.criteria.${criteriaIndex}.display_name`
		}),
		[categoryKey, criteriaIndex]
	);

	const criteriaType = useWatch({name: fieldNames.type});

	const showNameField = criteriaType !== CRITERIA_TYPES.FREE_QUESTION;
	const showWeightField =
		criteriaType !== CRITERIA_TYPES.YES_OR_NO_QUESTION &&
		criteriaType !== CRITERIA_TYPES.FREE_QUESTION;

	// Clear hidden field values when type changes
	useEffect(() => {
		if (!showWeightField) {
			setValue(fieldNames.weight, '', {shouldValidate: false});
		}
		if (!showNameField) {
			setValue(fieldNames.displayName, '', {shouldValidate: false});
		}
	}, [showWeightField, showNameField, setValue, fieldNames]);

	return {
		showNameField,
		showWeightField,
		fieldNames
	};
};
