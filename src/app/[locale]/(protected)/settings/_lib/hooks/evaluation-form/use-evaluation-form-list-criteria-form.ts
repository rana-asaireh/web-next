import {useWatch} from 'react-hook-form';
import {
	IUseEvaluationFormListCriteriaFormParams,
	IUseEvaluationFormListCriteriaFormReturn
} from '@settings/_lib/models/evaluation-form.interface';
import {CRITERIA_TYPES} from '@settings/_lib/constants/evaluation-form.constant';
import {useFieldArrayFieldConditionalUnregister} from '@bloovo/web-core/hooks';

export const useEvaluationFormListCriteriaForm = ({
	categoryKey,
	criteriaIndex
}: IUseEvaluationFormListCriteriaFormParams): IUseEvaluationFormListCriteriaFormReturn => {
	const fieldNames = {
		type: `${categoryKey}.criteria.${criteriaIndex}.type`,
		weight: `${categoryKey}.criteria.${criteriaIndex}.weight`,
		displayName: `${categoryKey}.criteria.${criteriaIndex}.display_name`,
		optional: `${categoryKey}.criteria.${criteriaIndex}.optional`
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
