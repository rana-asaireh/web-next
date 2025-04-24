import type {Metadata} from 'next';
import {getStreamableFileUrl} from '@core/utils/files';
import {IMetadataResponse} from '@core/models/metadata-response-interface';
import jobbitLogo from '@public/images/logos/jobbit-logo.webp';
import {jbFetch} from '@core/utils/http/jb-fetch';
import {headers} from 'next/headers';

//function to get the Base URL from header
export const getServerBaseUrl = async (): Promise<string> => {
	const headersList = await headers();
	const protocol = headersList.get('x-forwarded-proto') || 'https';
	const host = headersList.get('host');

	return `${protocol}://${host}`;
};

// Function to fetch SEO metadata from the API and generate metadata for the page
export const generateMetadata = async (): Promise<Metadata> => {
	try {
		const baseUrl = await getServerBaseUrl();

		const metaDataResponse = await jbFetch<IMetadataResponse>(
			`/settings/seo`,
			{
				headers: {
					'Content-Type': 'application/json'
				}
			}
		);
		const {logo, openGraphImage, mainTitle, description, keywords} =
			metaDataResponse;

		const logoUrl = logo
			? getStreamableFileUrl({id: logo})
			: new URL(jobbitLogo?.src, baseUrl).toString();

		const openGraphUrl = openGraphImage
			? getStreamableFileUrl({id: openGraphImage})
			: logoUrl; // Use logo as fallback for OG image

		const title = mainTitle || 'Jobbit';

		return {
			title,
			description,
			metadataBase: new URL(baseUrl),
			icons: {
				icon: logoUrl,
				apple: logoUrl,
				shortcut: logoUrl
			},
			openGraph: {
				type: 'website',
				images: [{url: openGraphUrl, alt: title}],
				description,
				title,
				siteName: title
			},
			keywords,
			robots: 'index, follow' // Improve SEO control  Allows search engines to index the page to appear in search result
		};
	} catch {
		return {
			title: 'Jobbit'
		};
	}
};
