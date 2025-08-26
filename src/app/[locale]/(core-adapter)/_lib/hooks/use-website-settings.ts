import {useCallback} from 'react';
import {CORE_APIS} from '../constant/apis';
import {
	IWebsiteSettings,
	IUseWebsiteSettings
} from '../model/website-settings.interface';
import {revalidateByExactMatchApiKeys} from '../utils/swr';
import useKbFetch from './use-kb-fetch';

export const useWebsiteSettings = (): IUseWebsiteSettings => {
	const settingsApi = CORE_APIS.SETTINGS;
	const {
		data: settings,
		isLoading: isLoadingSettings,
		error: settingsError
	} = useKbFetch<IWebsiteSettings>({url: settingsApi});

	const reValidateWebsiteSettings = useCallback(() => {
		revalidateByExactMatchApiKeys({
			keysToRevalidate: [settingsApi]
		});
	}, []);

	return {
		settings,
		isLoadingSettings,
		settingsError,
		reValidateWebsiteSettings
	};
};
