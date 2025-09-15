import React, {ReactNode} from 'react';
import {DYNAMIC_PAGE_TEMPLATES_API} from '../constants/apis';
import {replacePlaceholdersWithTranslations} from '../utils/landing-page';
import {getTranslations} from 'next-intl/server';
import {LANDING_PAGE_PREDEFINED_COMPONENTS} from '@public-module/_lib/constants/landing-page.constants';
import {IDynamicPageTemplateInterface} from '@public-module/_lib/models/page-template.interface';
import AosContainer from '@public-module/_lib/components/aos-container/aos-container';
import {KbHtmlRenderer} from '@core-adapter/_lib/components/kb-html-renderer/kb-html-renderer';
import {fetchServerApi} from '@core-adapter/_lib/utils/fetch';

const LandingPage = async (): Promise<ReactNode> => {
	const t = await getTranslations('landing-page');
	const data = await fetchServerApi<IDynamicPageTemplateInterface>({
		url: DYNAMIC_PAGE_TEMPLATES_API.replace('{key}', 'landing-page')
	});

	const landingHtmlPage = replacePlaceholdersWithTranslations({
		stringData: data?.template || '',
		t
	});

	return (
		<AosContainer>
			{data?.template && (
				<KbHtmlRenderer
					htmlString={landingHtmlPage}
					preDefinedElementsToRender={
						LANDING_PAGE_PREDEFINED_COMPONENTS
					}
				></KbHtmlRenderer>
			)}
		</AosContainer>
	);
};

export default LandingPage;
