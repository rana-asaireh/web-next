import React, {ReactNode} from 'react';
import {DYNAMIC_PAGE_TEMPLATES_API} from '@public-module/_lib/constants/apis';
import {Metadata} from 'next';
import {IDynamicPageTemplateInterface} from '@public-module/_lib/models/page-template.interface';
import {getTranslations} from 'next-intl/server';
import {replacePlaceholdersWithTranslations} from '@public-module/_lib/utils/landing-page';
import {LANDING_PAGE_PREDEFINED_COMPONENTS} from '@public-module/_lib/constants/landing-page.constants';
import usePageTemplate from '@public-module/_lib/hooks/use-page-template';
import AosContainer from '@public-module/_lib/components/aos-container/aos-container';
import {KbHtmlRenderer} from '@core-adapter/_lib/components/kb-html-renderer/kb-html-renderer';
import {fetchServerApi} from '@core-adapter/_lib/utils/fetch';
export async function generateMetadata({
	params
}: {
	params: Promise<{[key: string]: string}>;
}): Promise<Metadata> {
	const {page_slug} = await params;
	const data = await fetchServerApi<IDynamicPageTemplateInterface>({
		url: DYNAMIC_PAGE_TEMPLATES_API.replace('{key}', page_slug)
	});
	return {title: data?.title, ...data.metaTags};
}

const Page = async ({
	params
}: {
	params: Promise<{[key: string]: string}>;
}): Promise<ReactNode> => {
	const {page_slug} = await params;
	const {getPageTemplate} = usePageTemplate();
	const t = await getTranslations(page_slug);
	const pageTemplate = await getPageTemplate({templateKey: page_slug});
	const htmlPage = replacePlaceholdersWithTranslations({
		stringData: pageTemplate?.template || '',
		t
	});

	return (
		<AosContainer>
			{htmlPage && (
				<KbHtmlRenderer
					htmlString={htmlPage}
					preDefinedElementsToRender={
						LANDING_PAGE_PREDEFINED_COMPONENTS
					}
				/>
			)}
		</AosContainer>
	);
};

export default Page;
