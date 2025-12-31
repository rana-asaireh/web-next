import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';

export const useKbCurrencyDisplay = (): {
	isCustomSarCurrency: boolean;
	decodedCurrency: string;
} => {
	const {settings} = useWebsiteSettings();
	const currencySource = settings?.default_currency?.abbreviation || '';
	const shouldDecode = currencySource.includes('&#x') || currencySource.includes('&');

	const decodeHtmlEntities = ({str}: {str: string}) => {
		const parser = new DOMParser();
		const doc = parser.parseFromString(`<!doctype html><body>${str}`, 'text/html');

		return doc.body.textContent || '';
	};
	const decodedCurrency = shouldDecode ? decodeHtmlEntities({str: currencySource}) : currencySource;
	/**
	 * Checks if the decoded currency is a Private Use Area character
	 * Used to identify custom currency symbols (e.g., SAR)
	 */
	const isCustomSarCurrency = /^[\uE000-\uF8FF]$/.test(decodedCurrency);

	return {isCustomSarCurrency, decodedCurrency};
};
