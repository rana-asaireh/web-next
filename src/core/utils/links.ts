import {LAYOUT_COLORS} from '@core/ui/theme/constants';
import {PLATFORMS_REGEX_MAP} from '../constants/validations.constant';

export const getActiveLinkStyle = ({
	href,
	pathname
}: {
	href: string;
	pathname: string;
}): string => {
	return pathname?.includes(href)
		? LAYOUT_COLORS.INFO_HEADING
		: LAYOUT_COLORS.BLACK;
};

export const handleLinkWithHttps = ({link}: {link: string}): string => {
	return link?.startsWith('http://') || link?.startsWith('https://')
		? link
		: `https://${link}`;
};

export const getValidPlatformLinkPattern = ({
	matchedFieldValue: platform
}: {
	matchedFieldValue: string;
}): string => {
	return `\u200E${PLATFORMS_REGEX_MAP[platform as keyof typeof PLATFORMS_REGEX_MAP] || ''}\u200E`;
};
