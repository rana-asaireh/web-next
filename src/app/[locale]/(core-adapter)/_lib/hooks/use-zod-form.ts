import {
	FieldValues,
	ResolverOptions,
	useForm,
	UseFormProps,
	UseFormReturn
} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {ICreateZodSchema} from '@bloovo/web-core/ui';
import {createZodSchema} from '@bloovo/web-core/utils';
import {useTranslations} from 'next-intl';
import {$ZodIssue, ParseContext} from 'zod/v4/core';
import {hasNestedField} from '../utils/form.utils';

/**
 * A custom hook that integrates Zod schema validation with React Hook Form.
 * It dynamically creates a Zod schema from a given input configuration and provides
 * form handling utilities.
 *
 * @template TFieldValues - The type of the form's field values.
 * @param {object} props - The properties for the hook.
 * @param {ICreateZodSchema['inputSchema']} props.inputSchema - The array of schema definitions for the form fields.
 * @param {ICreateZodSchema['validateDependencyFields']} [props.validateDependencyFields] - Flag to control dependency validation.
 * @param {ICreateZodSchema['ignoredValidationRules']} [props.ignoredValidationRules] - A list of validation rules to ignore.
 * @param {ICreateZodSchema['fieldsToPreserveValidation']} [props.fieldsToPreserveValidation] - Fields that should always be validated, regardless of other conditions.
 * @param {boolean} [props.shouldUnregister=false] - If set to `true`, validation will only apply to visible (mounted) fields.
 * This is achieved by filtering the validation schema to include only the fields present in the form data when validation runs.
 * It is essential for dynamic forms where fields are conditionally rendered.
 * @param {Omit<UseFormProps<TFieldValues>, 'resolver'>} props.rest - The rest of the standard `react-hook-form` `UseFormProps`.
 * @returns {UseFormReturn<TFieldValues>} The return value from `react-hook-form`'s `useForm` hook, including methods like `register`, `handleSubmit`, `formState`, etc.
 */
export const useZodForm = <TFieldValues extends FieldValues = FieldValues>({
	inputSchema,
	validateDependencyFields,
	ignoredValidationRules,
	fieldsToPreserveValidation,
	shouldUnregister = false,
	...rest
}: ICreateZodSchema &
	Omit<
		UseFormProps<TFieldValues>,
		'resolver'
	>): UseFormReturn<TFieldValues> => {
	const t = useTranslations('core');

	const resolver = async (
		data: TFieldValues,
		context: ParseContext<$ZodIssue>,
		options: ResolverOptions<TFieldValues>
	) => {
		let filteredSchemas = [...inputSchema];
		// Filter schemas to validate only visible fields in the form when shouldUnregister is enabled
		// This is crucial for dynamic forms where fields are conditionally rendered
		if (shouldUnregister) {
			filteredSchemas = filteredSchemas.filter((input) => {
				// Exclude delegation_to from validation if delegation_not_specified is true
				if (
					input.name === 'delegation_to' &&
					data.delegation_not_specified === true
				) {
					return false;
				}

				// Use hasNestedField to properly handle both flat and nested field names
				// e.g., "label" (flat) and "validations.minAge" (nested)
				return hasNestedField({data, fieldPath: input.name});
			});
		}
		const schema = createZodSchema({
			inputSchema: filteredSchemas,
			validateDependencyFields,
			ignoredValidationRules,
			fieldsToPreserveValidation,
			t
		});

		return await zodResolver(schema)(data, context, options);
	};

	return useForm<TFieldValues>({
		resolver,
		shouldUnregister,
		...rest
	});
};
