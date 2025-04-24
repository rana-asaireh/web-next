import React, {ReactNode} from 'react';
import {DYNAMIC_PAGE_TEMPLATES_API} from '../constants/apis';
import {replacePlaceholdersWithTranslations} from '../utils/landing-page';
import {jbFetch} from '@/core/utils/http/jb-fetch';
import {getTranslations} from 'next-intl/server';
import {JbHtmlRenderer} from '@core/ui/components/jb-html-renderer/jb-html-renderer';
import {LANDING_PAGE_PREDEFINED_COMPONENTS} from '@public-module/_lib/constants/landing-page.constants';
import {IDynamicPageTemplateInterface} from '@public-module/_lib/models/page-template.interface';
import AosContainer from '@public-module/_lib/components/aos-container/aos-container';

const LandingPage = async (): Promise<ReactNode> => {
	const t = await getTranslations('landing-page');
	const data = await jbFetch<IDynamicPageTemplateInterface>(
		DYNAMIC_PAGE_TEMPLATES_API.replace('{key}', 'landing-page')
	);

	const landingHtmlPage = replacePlaceholdersWithTranslations({
		stringData: data?.template || '',
		t
	});

	return (
		<AosContainer>
			{data?.template && (
				<JbHtmlRenderer
					htmlString={landingHtmlPage}
					preDefinedElementsToRender={
						LANDING_PAGE_PREDEFINED_COMPONENTS
					}
				></JbHtmlRenderer>
			)}
		</AosContainer>
	);
};

export default LandingPage;
