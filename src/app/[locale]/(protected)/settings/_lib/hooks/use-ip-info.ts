import {getLocalStorage, setLocalStorage} from '@bloovo/web-core/utils';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {SETTINGS_API_LINKS} from '@settings/_lib/constants/api';
import {IIpInfoData, IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {useEffect} from 'react';

export const useIPInfo = ({settings}: {settings?: IWebsiteSettings}): {ipInfoData?: IIpInfoData} => {
	const ipInfoApi = SETTINGS_API_LINKS.IP_INFO;
	const cachedCountryCode = getLocalStorage({
		name: 'countryCode',
		withParse: false
	});

	const {data} = useKbFetch<IIpInfoData>({
		url: ipInfoApi,
		shouldHitApi: !cachedCountryCode
	});

	useEffect(() => {
		if (!!data && !!settings) {
			const countryFromData = data.country;
			const countryCodeValue =
				countryFromData === 'IL' ? 'PS' : (countryFromData ?? settings.phone_default_country?.iso_code);
			setLocalStorage({
				name: 'countryCode',
				value: countryCodeValue,
				withStringify: false
			});
		}
	}, [data, settings]);

	return {
		ipInfoData: data
	};
};
