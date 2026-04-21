import {
	IFunnelAnalyticsItem,
	IFunnelItem,
	IProcessItem,
	IRecruitmentProcessResponse
} from '@dashboard/_lib/models/dashboard-funnel-analytics.interface';
import {LanguagesAbbreviations, ITranslateFunction} from '@bloovo/web-core/models';
import {STAGES_ORDER} from '@jobs/_lib/constants/constants';
import {PROCESS_STAGES_ORDER} from '@dashboard/_lib/constants/dashboard-jobs-analytics.constants';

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
	if (order === STAGES_ORDER.UNSUCCESSFUL) return 'red.1';
	if (order === STAGES_ORDER.SUCCESSFUL) return 'primary.4';
	if (order === STAGES_ORDER.JUNK) return 'primary.2';
	const shade = Math.max(6 - index, 4);

	return `primary.${shade}`;
};

/**
 * Returns the Mantine text color token for a funnel bar based on its index and stage order.
 */
export const getFunnelBarTextColor = ({index, order}: {index: number; order?: number}): string => {
	if (order === STAGES_ORDER.UNSUCCESSFUL) return 'red.7';
	if (order === STAGES_ORDER.SUCCESSFUL || order === STAGES_ORDER.JUNK) return 'dark.5';

	return index < 1 ? 'white' : 'dark.8';
};

export const getFunnelData = ({
	funnelRaw,
	lang
}: {
	funnelRaw?: IFunnelAnalyticsItem[];
	lang: LanguagesAbbreviations;
}): IFunnelItem[] => {
	return (funnelRaw ?? [])
		.filter((item) => item.total_applications === undefined)
		.sort((itemA, itemB) => (itemA.order ?? 0) - (itemB.order ?? 0))
		.map((item) => ({
			label: item.translations?.[lang]?.name || (item.name ?? ''),
			count: Number(item.count ?? 0),
			percentage: Number(item.percentage ?? 0),
			order: item.order,
			rejected: Number(item.rejected ?? 0)
		}));
};

export const getProcessData = ({
	processRaw,
	messages,
	t
}: {
	processRaw?: IRecruitmentProcessResponse;
	messages: {dashboard?: Record<string, string>};
	t: ITranslateFunction;
}): IProcessItem[] => {
	return Object.entries(processRaw?.[0] ?? {})
		.filter(([key, days]) => {
			const normalizedKey = key.toLowerCase();

			return days !== null && days !== undefined && PROCESS_STAGES_ORDER.includes(normalizedKey);
		})
		.sort(([keyA], [keyB]) => {
			const indexA = PROCESS_STAGES_ORDER.indexOf(keyA.toLowerCase());
			const indexB = PROCESS_STAGES_ORDER.indexOf(keyB.toLowerCase());

			return indexA - indexB;
		})
		.map(([key, days]) => {
			const normalizedKey = key.toLowerCase();
			const label = messages.dashboard?.[normalizedKey]
				? t(normalizedKey as Parameters<ITranslateFunction>[0])
				: formatRecruitmentProcessKey({rawKey: key});

			return {
				label,
				avg_days: parseFloat(Number(days).toFixed(1))
			};
		});
};

export const getFunnelBarsRejectedItems = ({funnelData}: {funnelData: IFunnelItem[]}): IFunnelItem[] => {
	return funnelData.filter((item) => item.rejected > 0);
};

export const getFunnelBarWidth = ({percentage, isLast}: {percentage: number; isLast: boolean}): number => {
	return isLast ? 100 : percentage > 0 ? percentage : 5;
};
