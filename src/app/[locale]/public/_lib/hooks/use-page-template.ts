import {IDynamicPageTemplateInterface} from '@public-module/_lib/models/page-template.interface';
import {DYNAMIC_PAGE_TEMPLATES_API} from '@public-module/_lib/constants/apis';
import {redirect} from 'next/navigation';
import {fetchServerApi} from '@core-adapter/_lib/utils/fetch';
import {ROUTES} from '@auth/_lib/constants/routes.constants';

const usePageTemplate = (): {
	getPageTemplate: ({
		templateKey
	}: {
		templateKey: string;
	}) => Promise<IDynamicPageTemplateInterface>;
} => {
	const getPageTemplate = async ({templateKey}: {templateKey: string}) => {
		try {
			return await fetchServerApi<IDynamicPageTemplateInterface>({
				url: DYNAMIC_PAGE_TEMPLATES_API.replace('{key}', templateKey)
			});
		} catch {
			redirect(ROUTES.NOT_FOUND);
		}
	};

	return {
		getPageTemplate
	};
};

export default usePageTemplate;
