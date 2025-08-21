import {API_URLS} from '../constant/apis';
import {ILanguage, IUseLanguages} from '../model/language';
import useKbFetch from './use-kb-fetch';

export const useLanguages = (): IUseLanguages => {
	const {
		data: languagesData,
		isLoading,
		error
	} = useKbFetch<{docs: ILanguage[]}>({
		url: `${API_URLS.DICTIONARY_LANGUAGES}?limit=1000`
	});

	const defaultLanguage = languagesData?.docs?.find(
		({is_default}: ILanguage) => is_default
	);

	return {
		languages: languagesData?.docs || [],
		defaultLanguage,
		isLoading,
		error
	};
};
