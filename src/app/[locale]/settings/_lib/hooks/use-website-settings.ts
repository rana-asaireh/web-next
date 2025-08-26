import {useCallback} from 'react';
import {
	IWebsiteSettings,
	IUseWebsiteSettings
} from '@/app/[locale]/settings/_lib/models/website-settings.interface';
import {revalidateByExactMatchApiKeys} from '@core-adapter/_lib/utils/swr';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {SETTINGS_API_LINKS} from '@settings/_lib/constants/api';

export const useWebsiteSettings = (): IUseWebsiteSettings => {
	const settingsApi = SETTINGS_API_LINKS.SETTINGS;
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
