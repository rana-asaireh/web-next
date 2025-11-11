import type {Metadata} from 'next';
import {headers} from 'next/headers';
import {StaticImageData} from 'next/image';
import {getStreamableFileUrl} from './general';
import {fetchServerApi} from './fetch';
import {SETTINGS_API_LINKS} from '@settings/_lib/constants/api';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';

//function to get the Base URL from header
/**
 * Asynchronously retrieves the base URL for the server.
 *
 * This function constructs the server's base URL using header information.
 * It retrieves the protocol and host details from the request headers to create the full URL.
 * If the `x-forwarded-proto` header is available, its value is used as the protocol; otherwise, 'https' is the default.
 *
 * @returns {Promise<string>} A promise that resolves to the server's base URL in the format `{protocol}://{host}`.
 */
export const getServerBaseUrl = async (): Promise<string> => {
	const headersList = await headers();
	const protocol = headersList.get('x-forwarded-proto') || 'https';
	const host = headersList.get('host');

	return `${protocol}://${host}`;
};

// Function to fetch SEO metadata from the API and generate metadata for the page
/**
 * Asynchronously generates metadata for a webpage using the provided default logo and settings.
 *
 * @param {Object} params - The parameters for metadata generation.
 * @param {string} params.defaultLogo - The default logo URL to fall back on if no logo is provided in the settings.
 * @returns {Promise<Metadata>} A promise that resolves to the generated metadata object, which includes properties like title, description, icons, openGraph settings, and more.
 *                              If an error occurs, a fallback metadata object is returned with a default title.
 *
 * The function fetches SEO settings from the server, processes them, and constructs a metadata object that can be used
 * to enhance the SEO and social sharing properties of a webpage.
 */
export const generateMetadata = async ({
	defaultLogo,
	defaultTitle
}: {
	defaultLogo: StaticImageData;
	defaultTitle: string;
}): Promise<Metadata> => {
	try {
		const baseUrl = await getServerBaseUrl();
		const metaDataResponse = await fetchServerApi<IWebsiteSettings>({
			url: SETTINGS_API_LINKS.SETTINGS
		});
		const {
			default_social_sharing_image,
			main_site_title,
			site_description: description,
			site_keywords: keywords,
			favicon,
			company_name
		} = metaDataResponse || {};
		const logoUrl = favicon
			? getStreamableFileUrl({id: favicon})
			: new URL(defaultLogo.src, baseUrl).toString();
		const openGraphUrl = default_social_sharing_image
			? getStreamableFileUrl({id: default_social_sharing_image})
			: logoUrl; // Use logo as fallback for OG image
		const title = main_site_title || company_name || defaultTitle;
		const titleResult = {
			default: title,
			template: `%s - ${title}`
		};

		const searchEnable =
			process.env.NEXT_PUBLIC_ENABLE_SEARCH_ENGINE?.trim();

		const robots =
			searchEnable == 'false' ? 'noindex, nofollow' : 'index, follow';
		// eslint-disable-next-line no-console
		console.log(
			'searchEnable=>',
			searchEnable,
			'searchEnable == false=>',
			searchEnable == 'false',
			'searchEnable?.length=>',
			searchEnable?.length,
			'typeof searchEnable=>',
			typeof searchEnable,
			'robots result=>',
			robots
		);

		return {
			title: titleResult,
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
			robots // Improve SEO control Allows search engines to index the page to appear in search result
		};
	} catch {
		return {
			title: 'KABi'
		};
	}
};
