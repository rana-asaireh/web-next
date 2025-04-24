import React from 'react';
import LandingPage from './(public)/_lib/components/landing-page';
import {Metadata} from 'next';
import {jbFetch} from '@core/utils/http/jb-fetch';
import {DYNAMIC_PAGE_TEMPLATES_API} from '@public-module/_lib/constants/apis';
import {IDynamicPageTemplateInterface} from '@public-module/_lib/models/page-template.interface';

export async function generateMetadata(): Promise<Metadata> {
	const data = await jbFetch<IDynamicPageTemplateInterface>(
		DYNAMIC_PAGE_TEMPLATES_API.replace('{key}', 'landing-page')
	);

	return {title: data?.title, ...data.metaTags};
}
const Home = (): React.ReactNode => {
	return <LandingPage />;
};

export default Home;
