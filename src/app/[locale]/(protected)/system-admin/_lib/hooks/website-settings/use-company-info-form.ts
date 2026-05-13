import {useTranslations} from 'next-intl';
import {useError} from '@bloovo/web-core/hooks';
import {Errors} from '@bloovo/web-core/models';
import {kbFetch, removeEmptyFields, showSuccessToast} from '@bloovo/web-core/utils';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {SETTINGS_API_LINKS} from '@settings/_lib/constants/api';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {WEBSITE_SETTINGS_APIS} from '@system-admin/_lib/constants/apis';
import {
	ICompanyInfoFormValues,
	ICompanyInfoUpdatePayload,
	IUseCompanyInfoFormReturn
} from '@system-admin/_lib/models/company-info.interface';
import {getCompanyInfoSchema} from '@system-admin/_lib/utils/company-info-schema';

export const useCompanyInfoForm = (): IUseCompanyInfoFormReturn => {
	const t = useTranslations('website_settings');
	const {error, setErrors, resetErrors} = useError();
	const {settings} = useWebsiteSettings();
	const inputSchema = getCompanyInfoSchema({
		t,
		companyDomainOptions: settings?.company_domain || [],
		signUpDomainRestrictionOptions: settings?.user_domain_restriction || [],
		fakeEmailsRestrictionOptions: settings?.fake_emails_restriction || []
	});

	const getDefaultValues = (): ICompanyInfoFormValues => {
		const {company_domain, user_domain_restriction, fake_emails_restriction, company_website, translations} =
			settings || {};
		const formData = {
			company_domain,
			user_domain_restriction,
			fake_emails_restriction,
			company_name_en: translations?.EN?.company_name,
			company_name_ar: translations?.AR?.company_name,
			company_website
		};

		return formData as ICompanyInfoFormValues;
	};

	const methods = useZodForm<ICompanyInfoFormValues>({
		inputSchema,
		defaultValues: getDefaultValues(),
		validateDependencyFields: true
	});

	const handleUpdateCompanyInfo = async (data: ICompanyInfoFormValues): Promise<void> => {
		resetErrors();
		removeEmptyFields({data, withEmptyStringRemoving: true});
		const {
			company_domain,
			user_domain_restriction,
			fake_emails_restriction,
			company_website,
			company_name_en,
			company_name_ar
		} = data;
		const payload: ICompanyInfoUpdatePayload = {
			company_domain,
			user_domain_restriction,
			fake_emails_restriction,
			company_website,
			translations: {
				EN: {company_name: company_name_en},
				AR: {company_name: company_name_ar}
			}
		};

		try {
			await kbFetch(WEBSITE_SETTINGS_APIS.UPDATE_COMPANY_INFO, {
				method: 'PATCH',
				payload
			});
			await revalidateByBaseApiKeys({
				keysToRevalidate: [SETTINGS_API_LINKS.SETTINGS]
			});
			showSuccessToast({
				message: t('company_info_updated_successfully')
			});
		} catch (submitError) {
			setErrors(submitError as Errors);
		}
	};

	return {
		methods,
		inputSchema,
		loading: methods.formState.isSubmitting,
		error,
		handleUpdateCompanyInfo
	};
};
