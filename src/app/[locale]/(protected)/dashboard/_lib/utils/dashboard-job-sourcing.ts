import {ITranslateFunction} from '@bloovo/web-core/models';
import type {ComponentType} from 'react';
import type {IconProps} from '@tabler/icons-react';
import {IDashboardJobSources, IJobSourceEnriched} from '@dashboard/_lib/models/dashboard-job-sources.interface';
import {DEFAULT_JOB_SOURCES, JOB_SOURCES_CONFIG} from '@dashboard/_lib/constants/dashboard-jobs-analytics.constants';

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

export const buildEnrichedJobSources = ({
	jobSourcesData,
	isLoading
}: {
	jobSourcesData: IDashboardJobSources | undefined;
	isLoading: boolean;
}): IJobSourceEnriched[] => {
	const apiDocs = jobSourcesData?.docs || [];

	if (apiDocs.length === 0 && !isLoading) {
		return DEFAULT_JOB_SOURCES.map(({source, icon, color}) => ({source, count: 0, icon, color}));
	}

	return apiDocs.map(({source, count}) => ({
		source,
		count,
		icon: getJobSourceIcon({source}),
		color:
			DEFAULT_JOB_SOURCES.find(({source: defaultSource}) => defaultSource === source.toLowerCase())?.color ||
			'blue'
	}));
};
