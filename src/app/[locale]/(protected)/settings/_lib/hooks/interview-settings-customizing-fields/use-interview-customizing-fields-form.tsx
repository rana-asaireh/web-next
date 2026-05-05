import {useState} from 'react';
import {useTranslations} from 'next-intl';
import {useError, useRouteHistory} from '@bloovo/web-core/hooks';
import {useInterviewCustomizingFieldsActions} from './use-interview-customizing-fields-actions';
import {IInputBuilderData} from '@settings/_lib/models/input-builder/input-builder.interface';
import {IUseInterviewCustomizingFieldsFormReturn} from '@settings/_lib/models/interview-settings-cutomizing-fields.interface';
import {useRouter} from 'next/navigation';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useLanguages} from '@settings/_lib/hooks/use-languages';
import {
	getDropdownValuesSchema,
	getInputBuilderSchemasThatNeedValidations,
	getInputBuilderTranslatedLabelInputSchema,
	getMinimumAgeSchema
} from '@settings/_lib/utils/input-builder/input-builder-schema';
import {InputBuilderTypes} from '@settings/_lib/constants/input-builder/input-builder.constants';
import {formatInputBuilderItemPayload} from '@settings/_lib/utils/input-builder/input-builder.utils';
import {showSuccessToast} from '@bloovo/web-core/utils';
import {INTERVIEW_EXTRA_FIELDS_API_LINKS} from '@settings/_lib/constants/api';
import {INTERVIEW_SETTINGS_CUSTOMIZING_FIELDS_ROUTES} from '@settings/_lib/constants/routes.constants';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';

export const useInterviewCustomizingFieldsForm = ({
	customizedFieldData
}: {
	customizedFieldData?: IInputBuilderData;
}): IUseInterviewCustomizingFieldsFormReturn => {
	const t = useTranslations('interview_customizing_fields');
	const tInputBuilder = useTranslations('input_builder');
	const [isLoading, setIsLoading] = useState(false);
	const {setErrors, resetErrors} = useError();
	const router = useRouter();
	const {redirectToPreviousRoute} = useRouteHistory({router});
	const {interviewCustomizingActions} = useInterviewCustomizingFieldsActions();
	const {languages} = useLanguages();
	const isUpdateMode = !!customizedFieldData;

	const getLanguagesValidationSchema = () => {
		const schemas = languages.map(({abbreviation, is_default}) =>
			getInputBuilderTranslatedLabelInputSchema({
				name: `translations.${abbreviation}.label`,
				label: 'label',
				required: is_default
			})
		);

		return schemas;
	};

	// Initialize form with validation schema
	const inputSchema = getInputBuilderSchemasThatNeedValidations({
		t: tInputBuilder,
		schemas: [
			getMinimumAgeSchema({t: tInputBuilder}),
			getDropdownValuesSchema({t: tInputBuilder}),
			...getLanguagesValidationSchema()
		]
	});

	const methods = useZodForm<IInputBuilderData>({
		inputSchema,
		shouldUnregister: true,
		defaultValues: customizedFieldData || {
			type: InputBuilderTypes.TEXT_INPUT,
			validations: {exists: true}
		}
	});

	const onSubmit = async (data: IInputBuilderData): Promise<void> => {
		setIsLoading(true);
		try {
			resetErrors();
			try {
				const {create, update} = interviewCustomizingActions({
					id: customizedFieldData?._id
				});
				const payload = formatInputBuilderItemPayload({
					inputBuilderItem: data
				});
				await (customizedFieldData ? update : create)(payload);

				showSuccessToast({
					message: customizedFieldData
						? t('interview_extra_field_updated_successfully')
						: t('interview_extra_field_created_successfully')
				});
				await revalidateByBaseApiKeys({
					keysToRevalidate: [INTERVIEW_EXTRA_FIELDS_API_LINKS.GET_ALL],
					revalidate: true
				});
				redirectToPreviousRoute({
					defaultRoute: INTERVIEW_SETTINGS_CUSTOMIZING_FIELDS_ROUTES.LIST_INTERVIEW_EXTRA_FIELDS
				});
			} catch (error) {
				setErrors(error as Error);
			}
		} finally {
			setIsLoading(false);
		}
	};

	const title = customizedFieldData ? t('update_interview_extra_field') : t('create_new_interview_extra_field');
	const submitLabel = isUpdateMode ? t('update') : t('create');

	return {
		isLoading,
		isUpdateMode,
		title,
		submitLabel,
		methods,
		onSubmit
	};
};
