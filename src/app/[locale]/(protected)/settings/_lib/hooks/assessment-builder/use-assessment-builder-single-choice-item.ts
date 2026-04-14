import {useCallback, useEffect} from 'react';
import {useFormContext, useWatch} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {InputSchema} from '@bloovo/web-core/ui';
import {IAssessmentAnswer} from '@settings/_lib/models/assessment-builder/assessment-builder.interface';
import {getSingleChoiceSchema} from '@settings/_lib/utils/assessment-builder.schema';
import {
	IUseAssessmentBuilderSingleChoiceItemProps,
	IUseAssessmentBuilderSingleChoiceItemReturn
} from '@settings/_lib/models/assessment-builder/assessment-builder.interface';

export const useAssessmentBuilderSingleChoiceItem = ({
	fieldPrefix,
	fieldIndex
}: IUseAssessmentBuilderSingleChoiceItemProps): IUseAssessmentBuilderSingleChoiceItemReturn => {
	const t = useTranslations('assessment_builder');
	const choicesSchema = getSingleChoiceSchema({t});
	const {children} = choicesSchema;
	const choiceOptionLabelSchema = {...children?.[0]} as InputSchema;
	const choiceOptionWithCheckBoxSchema = {...children?.[1]} as InputSchema;
	const {control, setValue, getValues} = useFormContext();
	const optionInputName = `${fieldPrefix}.option`;
	const isCorrectAnswerInputName = `${fieldPrefix}.with_checkbox`;

	// Watch for changes to the current correct answer field
	// its field name is with_checkbox to match api payload
	const isCorrectAnswer = useWatch({
		control,
		name: isCorrectAnswerInputName
	});

	const ensureOnlyOneChoiceIsCorrectAnswer = useCallback(() => {
		const optionsFieldName = fieldPrefix.slice(0, fieldPrefix.lastIndexOf('.'));
		const allOptions = getValues(optionsFieldName) as IAssessmentAnswer[];

		if (!Array.isArray(allOptions)) return;

		allOptions.forEach((option, index) => {
			// Optimization: Only update fields that actually need to change.
			// If another option is selected (and it's not the current one), unselect it.
			if (index !== fieldIndex && option.with_checkbox) {
				setValue(`${optionsFieldName}.${index}.with_checkbox`, false, {
					shouldValidate: false
				});
			}
		});
	}, [fieldIndex, fieldPrefix, getValues, setValue]);

	// When this switch is turned ON, turn off all others
	useEffect(() => {
		if (isCorrectAnswer) {
			ensureOnlyOneChoiceIsCorrectAnswer();
		}
	}, [isCorrectAnswer, ensureOnlyOneChoiceIsCorrectAnswer]);

	return {
		choiceOptionLabelSchema,
		choiceOptionWithCheckBoxSchema,
		optionInputName,
		isCorrectAnswerInputName
	};
};
