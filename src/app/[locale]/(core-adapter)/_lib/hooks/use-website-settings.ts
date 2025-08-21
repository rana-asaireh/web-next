import {useCallback} from 'react';
import {API_URLS} from '../constant/apis';
import {IUseWebsiteSettings, IWebsiteSettings} from '../model/website-settings';
import {revalidateByExactMatchApiKeys} from '../utils/swr';
import useKbFetch from './use-kb-fetch';

export const useWebsiteSettings = (): IUseWebsiteSettings => {
	const {
		data: settings,
		isLoading: isLoadingSettings,
		error: settingsError
	} = useKbFetch<IWebsiteSettings>({
		url: API_URLS.SETTINGS,
		swrOptions: {
			keepPreviousData: true
		}
	});

	const revalidateSettings = useCallback(async () => {
		await revalidateByExactMatchApiKeys({
			keysToRevalidate: [API_URLS.SETTINGS],
			revalidate: true
		});
	}, []);

	return {
		settings,
		isLoadingSettings,
		settingsError,
		revalidateSettings
	};
};
