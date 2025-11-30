import {useCallback} from 'react';
import {useFieldArray, useFormContext} from 'react-hook-form';
import {
	ISurvey,
	IUseSurveyBuilderListMarkingCriteriaReturn
} from '@settings/_lib/models/survey-builder-list.interface';

export const useSurveyBuilderListMarkingCriteria =
	(): IUseSurveyBuilderListMarkingCriteriaReturn => {
		const {control} = useFormContext<ISurvey>();
		const {
			fields: markingCriteriaFields,
			append: appendMarkingCriteria,
			remove: removeMarkingCriteria
		} = useFieldArray<ISurvey, 'survey_marking_criteria'>({
			control,
			name: 'survey_marking_criteria'
		});

		// Stabilize the remove callback to prevent child re-renders
		const handleRemove = useCallback(
			(index: number) => {
				removeMarkingCriteria(index);
			},
			[removeMarkingCriteria]
		);

		// Stabilize the append callback
		const handleAppend = useCallback(() => {
			appendMarkingCriteria({name: '', value: undefined});
		}, [appendMarkingCriteria]);

		return {
			markingCriteriaFields,
			handleRemove,
			handleAppend
		};
	};
