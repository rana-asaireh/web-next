import {useCallback} from 'react';
import {useFieldArray, useFormContext} from 'react-hook-form';
import {
	ISurvey,
	IUseSurveyBuilderListRecommendationOptionsReturn
} from '@settings/_lib/models/survey-builder-list.interface';

export const useSurveyBuilderListRecommendationOptions =
	(): IUseSurveyBuilderListRecommendationOptionsReturn => {
		const {control} = useFormContext<ISurvey>();
		const {
			fields: recommendationOptionsFields,
			append: appendRecommendationOption,
			remove: removeRecommendationOption
		} = useFieldArray<ISurvey, 'recommendation_options'>({
			control,
			name: 'recommendation_options'
		});

		// Stabilize the remove callback to prevent child re-renders
		const handleRemove = useCallback(
			(index: number) => {
				removeRecommendationOption(index);
			},
			[removeRecommendationOption]
		);

		// Stabilize the append callback
		const handleAppend = useCallback(() => {
			appendRecommendationOption({name: ''});
		}, [appendRecommendationOption]);

		return {
			recommendationOptionsFields,
			handleRemove,
			handleAppend
		};
	};
