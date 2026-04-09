import {STAGE_ORDER} from '@dashboard/_lib/constants/dashboard-funnel-analytics.constants';

/**
 * Converts a raw avg_ process key into a human-readable label.
 * e.g. "avg_checklist_with_upload" → "Average Time To Checklist With Upload"
 */
export const formatRecruitmentProcessKey = ({rawKey}: {rawKey: string}): string => {
	if (!rawKey) return '';
	const withoutPrefix = rawKey.replace(/^avg_/i, '');
	const words = withoutPrefix.split('_').map((word) => word.charAt(0).toUpperCase() + word.slice(1));

	return `Average Time To ${words.join(' ')}`;
};

/**
 * Returns the Mantine background color token for a funnel bar based on its index and stage order.
 */
export const getFunnelBarBgColor = ({index, order}: {index: number; order?: number}): string => {
	if (order === STAGE_ORDER.UNSUCCESSFUL) return 'red.1';
	if (order === STAGE_ORDER.SUCCESSFUL) return 'primary.2';
	if (order === STAGE_ORDER.JUNK) return 'primary.1';
	const shade = Math.max(6 - index, 3);

	return `primary.${shade}`;
};

/**
 * Returns the Mantine text color token for a funnel bar based on its index and stage order.
 */
export const getFunnelBarTextColor = ({index, order}: {index: number; order?: number}): string => {
	if (order === STAGE_ORDER.UNSUCCESSFUL) return 'red.7';
	if (order === STAGE_ORDER.SUCCESSFUL || order === STAGE_ORDER.JUNK) return 'dark.5';

	return index <= 1 ? 'white' : 'dark.8';
};
