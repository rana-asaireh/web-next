import {useWatch} from 'react-hook-form';
import {
	IUseSurveyBuilderListCriteriaFormParams,
	IUseSurveyBuilderListCriteriaFormReturn
} from '@settings/_lib/models/survey-builder.interface';
import {CRITERIA_TYPES} from '@settings/_lib/constants/survey-builder.constant';
import {useFieldArrayFieldConditionalUnregister} from '@bloovo/web-core/hooks';

export const useSurveyBuilderListCriteriaForm = ({
	categoryKey,
	criteriaIndex
}: IUseSurveyBuilderListCriteriaFormParams): IUseSurveyBuilderListCriteriaFormReturn => {
	const fieldNames = {
		type: `${categoryKey}.criteria.${criteriaIndex}.type`,
		weight: `${categoryKey}.criteria.${criteriaIndex}.weight`,
		displayName: `${categoryKey}.criteria.${criteriaIndex}.display_name`
	};
	const criteriaType = useWatch({name: fieldNames.type});
	const showCriteriaNameField = criteriaType !== CRITERIA_TYPES.FREE_QUESTION;
	const showWeightField =
		criteriaType !== CRITERIA_TYPES.YES_OR_NO_QUESTION && criteriaType !== CRITERIA_TYPES.FREE_QUESTION;

	useFieldArrayFieldConditionalUnregister({
		fieldName: fieldNames.displayName,
		show: showCriteriaNameField
	});

	useFieldArrayFieldConditionalUnregister({
		fieldName: fieldNames.weight,
		show: showWeightField
	});

	return {
		showCriteriaNameField,
		showWeightField,
		fieldNames
	};
};
