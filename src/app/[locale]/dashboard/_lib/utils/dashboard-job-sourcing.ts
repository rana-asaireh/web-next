import {ITranslateFunction} from '@bloovo/web-core/models';

/**
 * Resolves the display label for a job source, falling back to the raw source string
 * if no matching translation key exists.
 */
export const resolveSourceLabel = ({source, t}: {source: string; t: ITranslateFunction}): string => {
	const translationKey = source.toLowerCase();
	const translated = t(translationKey);

	return translated !== translationKey ? translated : source;
};

import {
	IconBrandLinkedin,
	IconBrandFacebook,
	IconBrandX,
	IconBrandWhatsapp,
	IconMail,
	IconWorld,
	IconBuilding
} from '@tabler/icons-react';
import type {ComponentType} from 'react';
import type {IconProps} from '@tabler/icons-react';

/**
 * Returns the matching icon component for a given job source name.
 * Falls back to IconBuilding for unknown sources.
 */
export const getJobSourceIcon = ({source}: {source: string}): ComponentType<IconProps> => {
	switch (source?.toLowerCase()) {
		case 'facebook':
			return IconBrandFacebook;
		case 'twitter':
			return IconBrandX;
		case 'whatsapp':
			return IconBrandWhatsapp;
		case 'linkedin':
			return IconBrandLinkedin;
		case 'email':
			return IconMail;
		case 'gulf':
		case 'gulf.com':
			return IconWorld;
		default:
			return IconBuilding;
	}
};
