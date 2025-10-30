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

export const useZodForm = <TFieldValues extends FieldValues = FieldValues>({
	inputSchema,
	validateDependencyFields,
	ignoredValidationRules,
	fieldsToPreserveValidation,
	shouldUnregister,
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
		// this used to validate only visible fields in the form
		if (shouldUnregister) {
			filteredSchemas = filteredSchemas.filter((input) => {
				return Object.keys(data).includes(input.name);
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
