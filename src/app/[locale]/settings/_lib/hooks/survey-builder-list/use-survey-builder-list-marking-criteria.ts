import {useFieldArray} from 'react-hook-form';
import {ISurvey, IUseSurveyBuilderListMarkingCriteriaReturn} from '@settings/_lib/models/survey-builder.interface';

export const useSurveyBuilderListMarkingCriteria = (): IUseSurveyBuilderListMarkingCriteriaReturn => {
	const {
		fields: markingCriteriaFields,
		append: appendMarkingCriteria,
		remove: removeMarkingCriteria
	} = useFieldArray<ISurvey, 'survey_marking_criteria'>({
		name: 'survey_marking_criteria'
	});

	const handleRemove = (index: number) => {
		removeMarkingCriteria(index);
	};

	const handleAppend = () => {
		appendMarkingCriteria({name: '', value: undefined});
	};

	return {
		markingCriteriaFields,
		handleRemove,
		handleAppend
	};
};
