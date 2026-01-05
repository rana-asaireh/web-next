import {useMemo} from 'react';
import {useFormContext, useWatch} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {
	IUnifiedFormulaHookProps,
	IGenericFormulaHookReturn
} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import {getFormulaSubFieldDropdownSchema} from '@settings/_lib/utils/hiring-programs/hiring-program.schema';
import {
	buildSubFieldOptions,
	findInputSchemaById,
	isCompositeType
} from '@settings/_lib/utils/hiring-programs/hiring-program.utils';
import {useDidUpdate} from '@mantine/hooks';

/**
 * Hook for managing sub-field input visibility, validation, and options
 *
 * @description Handles the sub-field dropdown for composite fields in the matching formula
 *
 * ## Scenarios
 *
 * | Scenario | Visibility | Required | Options |
 * |----------|------------|----------|---------|
 * | No field selected | Hidden | - | - |
 * | Non-composite field selected | Hidden | - | - |
 * | Composite field selected | Visible | Yes (if relation !== $hasValue) | Children excluding UPLOAD type |
 * | Composite + relation = $hasValue | Visible | No | Children excluding UPLOAD type |
 *
 * ## Reset Behavior
 *
 * | When | Action |
 * |------|--------|
 * | Main field changes | Reset sub_field to empty |
 *
 * @param namePrefix - Name prefix for the formula item
 * @param jobseekerFields - List of available jobseeker fields
 * @returns showSubField - Whether to render the sub-field input
 * @returns subFieldSchema - Schema for the sub-field dropdown
 */
export const useHiringProgramFormulaSubField = ({
	namePrefix,
	jobseekerFields
}: IUnifiedFormulaHookProps): IGenericFormulaHookReturn => {
	const t = useTranslations('hiring_program');
	const {setValue} = useFormContext();
	// Watch field and relation values
	const [fieldValue] = useWatch({
		name: [`${namePrefix}.field`]
	});

	// Find selected field object from ID
	const selectedField = useMemo(
		() => findInputSchemaById(jobseekerFields, fieldValue),
		[jobseekerFields, fieldValue]
	);

	// Scenario: Show only if field type is 'composite'
	const showSubField = isCompositeType(selectedField);

	// Scenario: Options from field.children, excluding UPLOAD type
	const subFieldOptions = useMemo(() => buildSubFieldOptions(selectedField), [selectedField]);

	// Build dropdown schema with current options
	// Note: isRequired is now handled internally via conditionalValidation with dependsOn
	const subFieldSchema = useMemo(
		() =>
			getFormulaSubFieldDropdownSchema({
				t,
				namePrefix,
				options: subFieldOptions,
				jobseekerFields
			}),
		[namePrefix, subFieldOptions, jobseekerFields]
	);

	useDidUpdate(() => {
		if (showSubField) {
			setValue(`${namePrefix}.sub_field`, '');
		}
	}, [showSubField, fieldValue]);

	return {
		show: showSubField,
		schema: subFieldSchema
	};
};
