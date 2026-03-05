import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {useLocale} from 'next-intl';
import {LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {ICurrency} from '@settings/_lib/models/website-settings.interface';

export const useKbCurrencyDisplay = ({
	currency,
	withTranslation = true
}: {
	currency?: ICurrency;
	withTranslation?: boolean;
}): {
	isCustomSarCurrency: boolean;
	decodedCurrency: string;
} => {
	const {settings} = useWebsiteSettings();
	const locale = useLocale().toLocaleUpperCase() as LANGUAGES_ABBREVIATION;
	const currencyData = currency || settings?.default_currency;
	const currencySource =
		locale == 'AR' && withTranslation
			? getFieldTranslation({locale, field: currencyData})
			: currencyData?.abbreviation || '';
	const shouldDecode = currencySource?.includes('&#x') || currencySource?.includes('&');

	const decodeHtmlEntities = ({str}: {str: string}) => {
		const parser = new DOMParser();
		const doc = parser.parseFromString(`<!doctype html><body>${str}`, 'text/html');

		return doc.body.textContent || '';
	};
	const decodedCurrency = shouldDecode ? decodeHtmlEntities({str: currencySource || ''}) : currencySource || '';
	/**
	 * Checks if the decoded currency is a Private Use Area character
	 * Used to identify custom currency symbols (e.g., SAR)
	 */
	const isCustomSarCurrency = /^[\uE000-\uF8FF]$/.test(decodedCurrency);

	return {isCustomSarCurrency, decodedCurrency};
};
