import {useLocale, useTranslations} from 'next-intl';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {SMS_SETTINGS_APIS} from '@system-admin/_lib/constants/apis';
import {
	ISmsServiceProvider,
	IUseSmsSettingsPrepareFormDataReturn
} from '@system-admin/_lib/models/system-admin.interface';
import {
	generateSmsSettingsInputSchema,
	getSmsSettingsDefaultValues,
	getSmsSettingsProvidersById,
	getUniqueSmsConfigFieldKeys
} from '@system-admin/_lib/utils/sms-settings-schema';

export const useSmsSettingsPrepareFormData = (): IUseSmsSettingsPrepareFormDataReturn => {
	const t = useTranslations('sms_settings');
	const locale = useLocale();
	const {settings, isLoadingSettings} = useWebsiteSettings();
	const {data: providersData, isLoading: isLoadingProviders} = useKbFetch<ISmsServiceProvider[]>({
		url: SMS_SETTINGS_APIS.GET_SMS_PROVIDERS
	});
	const providers: ISmsServiceProvider[] = providersData ?? [];
	const providersById = getSmsSettingsProvidersById(providers);
	const uniqueConfigKeys = getUniqueSmsConfigFieldKeys(providers);
	const providerOptions = providers.map((provider) => ({
		label: provider.name,
		value: provider._id,
		id: provider._id
	}));
	const inputSchema = generateSmsSettingsInputSchema({
		t,
		locale,
		providersById,
		providerOptions,
		uniqueConfigKeys
	});
	const defaultValues = getSmsSettingsDefaultValues({
		providers,
		persistedSms: settings?.sms_settings
	});
	const awaitingInitialData = isLoadingProviders || isLoadingSettings;
	const isLoading = awaitingInitialData;

	return {
		inputSchema,
		defaultValues,
		isLoading
	};
};
