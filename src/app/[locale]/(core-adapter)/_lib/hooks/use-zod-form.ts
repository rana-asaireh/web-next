import {
	FieldValues,
	useForm,
	UseFormProps,
	UseFormReturn
} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {ICreateZodSchema} from '@bloovo/web-core/ui';
import {createZodSchema} from '@bloovo/web-core/utils';

export const useZodForm = <TFieldValues extends FieldValues = FieldValues>({
	inputSchema,
	validateDependencyFields,
	ignoredValidationRules,
	fieldsToPreserveValidation,
	...rest
}: ICreateZodSchema &
	Omit<
		UseFormProps<TFieldValues>,
		'resolver'
	>): UseFormReturn<TFieldValues> => {
	const schema = createZodSchema({
		inputSchema,
		validateDependencyFields,
		ignoredValidationRules,
		fieldsToPreserveValidation
	});

	return useForm<TFieldValues>({
		resolver: zodResolver(schema),
		...rest
	});
};
