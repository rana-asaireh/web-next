import {useTranslations} from 'next-intl';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {SMS_SETTINGS_APIS} from '@system-admin/_lib/constants/apis';
import {
	IActiveSmsServiceResponse,
	ISmsServiceProvider,
	IUseSmsSettingsPrepareFormDataReturn
} from '@system-admin/_lib/models/sms-settings.interface';
import {getSmsSettingsInputSchema} from '@system-admin/_lib/utils/sms-settings.schema';
import {getSmsSettingsDefaultValues} from '@system-admin/_lib/utils/sms-settings-default-values';

export const useSmsSettingsPrepareFormData = (): IUseSmsSettingsPrepareFormDataReturn => {
	const t = useTranslations('sms_settings');
	const {data: providersData, isLoading: isLoadingProviders} = useKbFetch<ISmsServiceProvider[]>({
		url: SMS_SETTINGS_APIS.GET_SMS_PROVIDERS
	});
	const {data: activeSmsService, isLoading: isLoadingActive} = useKbFetch<IActiveSmsServiceResponse>({
		url: SMS_SETTINGS_APIS.GET_ACTIVE_SMS_SERVICE
	});

	const inputSchema = getSmsSettingsInputSchema({t, providers: providersData ?? []});
	const defaultValues = getSmsSettingsDefaultValues({providers: providersData ?? [], activeSmsService});

	return {
		inputSchema,
		defaultValues,
		providers: providersData ?? [],
		isLoading: isLoadingProviders || isLoadingActive
	};
};
