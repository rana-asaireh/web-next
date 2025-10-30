import {
	FieldValues,
	useForm,
	UseFormProps,
	UseFormReturn
} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {ICreateZodSchema} from '@bloovo/web-core/ui';
import {createZodSchema} from '@bloovo/web-core/utils';
import {useTranslations} from 'next-intl';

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
	const t = useTranslations('core');
	const schema = createZodSchema({
		inputSchema,
		validateDependencyFields,
		ignoredValidationRules,
		fieldsToPreserveValidation,
		t
	});

	return useForm<TFieldValues>({
		resolver: zodResolver(schema),
		...rest
	});
};
