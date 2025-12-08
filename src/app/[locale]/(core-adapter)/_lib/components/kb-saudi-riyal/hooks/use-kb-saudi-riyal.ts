import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';

export const useKbSaudiRiyal = (): {
	isSar: boolean;
	decodedCurrency: string;
} => {
	const {settings} = useWebsiteSettings();

	const decodeHtmlEntities = ({str}: {str: string}) => {
		const parser = new DOMParser();
		const doc = parser.parseFromString(`<!doctype html><body>${str}`, 'text/html');

		return doc.body.textContent || doc.body.innerText || '';
	};

	const currencySource = settings?.default_currency?.abbreviation || '';
	const shouldDecode = currencySource.includes('&#x') || currencySource.includes('&');
	const decodedCurrency = shouldDecode ? decodeHtmlEntities({str: currencySource}) : currencySource;

	const isSar = /^[\uE000-\uF8FF]$/.test(decodedCurrency);

	return {isSar, decodedCurrency};
};
