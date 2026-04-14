import {SETTINGS_API_LINKS} from '../constants/api';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {ILanguage, IUseLanguages} from '../models/language';

export const useLanguages = ({shouldHitApi}: {shouldHitApi: boolean} = {shouldHitApi: true}): IUseLanguages => {
	const {
		data: languagesData,
		isLoading,
		error
	} = useKbFetch<{docs: ILanguage[]}>({
		url: `${SETTINGS_API_LINKS.DICTIONARY_LANGUAGES}?limit=1000`,
		shouldHitApi
	});

	const defaultLanguage = languagesData?.docs?.find(({is_default}: ILanguage) => is_default);

	return {
		languages: languagesData?.docs || [],
		defaultLanguage,
		isLoading,
		error
	};
};
