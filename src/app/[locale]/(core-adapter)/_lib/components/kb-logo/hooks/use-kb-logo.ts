import {useMemo, useState} from 'react';
import {ILogoTheme} from '@settings/_lib/models/website-settings.interface';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {useLocale} from 'next-intl';
import {getStreamableFileUrl} from '@bloovo/web-core/utils';
import {IKbLogo} from '@bloovo/web-core/ui';
import {FILE_API_CONFIG} from '@core-adapter/_lib/constant/inputs';

export const useKbLogo = ({
	schema
}: {
	schema?: IKbLogo;
}): {
	logoUrl: string | null;
	logoKey: string | undefined;
	defaultSchema: IKbLogo;
} => {
	const {settings} = useWebsiteSettings();
	const locale = useLocale().toLocaleUpperCase();
	const [logoKey, setLogoKey] = useState<string | undefined>(undefined);

	// Get the logo URL for a specific locale
	const getLogoUrl = ({logo, locale}: {logo?: ILogoTheme; locale: string}): string | null => {
		const logoId = logo?.translations?.[locale.toUpperCase()] || logo?.logo;
		setLogoKey(logoId);

		return typeof logoId === 'string' && logoId?.trim()?.length > 0
			? getStreamableFileUrl({
					id: logoId,
					fileApiConfig: FILE_API_CONFIG
				})
			: null;
	};

	// Get the logo URL from the settings and memoize it
	const logoUrl = useMemo(() => {
		const {logo} = settings || {};

		return getLogoUrl({locale, logo});
	}, [settings]);

	// Define the default schema for the logo
	const defaultSchema =
		schema ||
		({
			src: logoUrl,
			height: 60,
			fit: 'contain',
			unoptimized: true
		} as IKbLogo);

	return {
		logoUrl,
		logoKey,
		defaultSchema
	};
};
