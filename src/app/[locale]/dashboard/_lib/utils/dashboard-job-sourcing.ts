import {ITranslateFunction} from '@bloovo/web-core/models';
import {JOB_SOURCES_CONFIG} from '@dashboard/_lib/constants/dashboard-job-sourcing.constants';
import type {ComponentType} from 'react';
import type {IconProps} from '@tabler/icons-react';

/**
 * Resolves the display label for a job source, falling back to the raw source string
 * if no matching translation key exists.
 */
export const resolveSourceLabel = ({source, t}: {source: string; t: ITranslateFunction}): string => {
	const translationKey = source.toLowerCase();
	const translated = t(translationKey);

	return translated !== translationKey ? translated : source;
};

/**
 * Returns the matching icon component for a given job source name.
 * Falls back to IconBuilding for unknown sources.
 */
export const getJobSourceIcon = ({source}: {source: string}): ComponentType<IconProps> => {
	const config = JOB_SOURCES_CONFIG[source?.toLowerCase()] || JOB_SOURCES_CONFIG.default;

	return config.icon;
};
