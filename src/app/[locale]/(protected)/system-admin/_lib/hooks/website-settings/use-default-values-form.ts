import {useLocale, useTranslations} from 'next-intl';
import {Errors, LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import {useError} from '@bloovo/web-core/hooks';
import {kbFetch, prepareFormData, removeEmptyFields, showSuccessToast} from '@bloovo/web-core/utils';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {SETTINGS_API_LINKS} from '@settings/_lib/constants/api';
import {
	IDefaultValuesFormValues,
	IDefaultValuesUpdatePayload,
	IUseDefaultValuesFormReturn
} from '@system-admin/_lib/models/default-values.interface';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {
	getDefaultValuesGeneralSchema,
	getDefaultValuesJobPostSchema,
	getDefaultValuesJobSeekerSchema
} from '@system-admin/_lib/utils/default-values-schema';
import {WEBSITE_SETTINGS_APIS} from '@system-admin/_lib/constants/apis';
import {LookupsType} from '@settings/_lib/models/lookups.type';

export const useDefaultValuesForm = (): IUseDefaultValuesFormReturn => {
	const t = useTranslations('website_settings');
	const locale = useLocale();
	const localeUpper = locale.toUpperCase();
	const {error, setErrors, resetErrors} = useError();
	const {settings} = useWebsiteSettings();
	const jobSeekerSchema = getDefaultValuesJobSeekerSchema({t, locale: localeUpper});
	const jobPostSchema = getDefaultValuesJobPostSchema({t, locale: localeUpper});
	const generalSchema = getDefaultValuesGeneralSchema({t, locale: localeUpper});

	const getDefaultValues = (): IDefaultValuesFormValues => {
		const {default_values, default_currency, phone_default_country} = settings || {};
		const formData = {
			...default_values,
			default_currency,
			phone_default_country
		};

		prepareFormData(formData, localeUpper as LANGUAGES_ABBREVIATION, '' as LookupsType);

		return formData as IDefaultValuesFormValues;
	};

	const methods = useZodForm<IDefaultValuesFormValues>({
		inputSchema: [...jobSeekerSchema, ...jobPostSchema, ...generalSchema],
		defaultValues: getDefaultValues(),
		validateDependencyFields: true
	});

	const handleUpdateDefaultValues = async (values: IDefaultValuesFormValues): Promise<void> => {
		resetErrors();
		const data = {...values};
		removeEmptyFields({data, withEmptyStringRemoving: true});
		const {default_currency, phone_default_country, ...defaultValues} = data;
		const payload: IDefaultValuesUpdatePayload = {
			default_values: {...defaultValues},
			default_currency,
			phone_default_country
		};
		try {
			await kbFetch(WEBSITE_SETTINGS_APIS.UPDATE_DEFAULT_VALUES, {
				method: 'PATCH',
				payload
			});
			await revalidateByBaseApiKeys({
				keysToRevalidate: [SETTINGS_API_LINKS.SETTINGS]
			});
			showSuccessToast({
				message: t('default_values_updated_successfully')
			});
		} catch (error) {
			setErrors(error as Errors);
		}
	};

	return {
		methods,
		loading: methods.formState.isSubmitting,
		error,
		handleUpdateDefaultValues
	};
};
