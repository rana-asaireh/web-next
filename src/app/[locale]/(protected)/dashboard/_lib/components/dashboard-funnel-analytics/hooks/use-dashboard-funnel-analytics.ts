import {useSearchParams} from 'next/navigation';
import {useFormContext, useWatch} from 'react-hook-form';
import {useLocale, useMessages, useTranslations} from 'next-intl';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {
	IFunnelAnalyticsItem,
	IRecruitmentProcessResponse
} from '@dashboard/_lib/models/dashboard-funnel-analytics.interface';
import {
	IFunnelItem,
	IProcessItem,
	IUseDashboardFunnelAnalytics
} from '@dashboard/_lib/models/dashboard-funnel-analytics.interface';
import {IDashboardFormData} from '@dashboard/_lib/models/dashboard.interface';
import {formatRecruitmentProcessKey} from '@dashboard/_lib/utils/dashboard-funnel-analytics';
import {LanguagesAbbreviations} from '@bloovo/web-core/models';

export const useDashboardFunnelAnalytics = (): IUseDashboardFunnelAnalytics => {
	const searchParams = useSearchParams();
	const {control} = useFormContext<IDashboardFormData>();
	const templateId = useWatch({control, name: 'funnel_analytics_stage_template'});
	const t = useTranslations('dashboard');
	const locale = useLocale();
	const lang = locale.toUpperCase() as LanguagesAbbreviations;
	const messages = useMessages() as {dashboard?: Record<string, string>};

	const baseParams = new URLSearchParams(Array.from(searchParams?.entries() || []));
	if (templateId) baseParams.set('funnel_analytics_stage_template', templateId);
	const queryString = baseParams.toString();

	const {data: funnelRaw, isLoading: isFunnelLoading} = useKbFetch<IFunnelAnalyticsItem[]>({
		url: `${API_LINKS.FUNNEL_ANALYTICS}?${queryString}`,
		swrOptions: {revalidateOnMount: true}
	});

	const funnelData: IFunnelItem[] = (funnelRaw ?? [])
		.filter((item) => item.total_applications === undefined)
		.sort((itemA, itemB) => (itemA.order ?? 0) - (itemB.order ?? 0))
		.map((item) => ({
			label: item.translations?.[lang]?.name || (item.name ?? ''),
			count: Number(item.count ?? 0),
			percentage: Number(item.percentage ?? 0),
			order: item.order,
			rejected: Number(item.rejected ?? 0)
		}));

	const {data: processRaw, isLoading: isProcessLoading} = useKbFetch<IRecruitmentProcessResponse>({
		url: `${API_LINKS.RECRUITMENT_PROCESS}?${queryString}`,
		swrOptions: {revalidateOnMount: true}
	});

	const PROCESS_STAGES_ORDER = [
		'avg_interview',
		'avg_assessment',
		'avg_checklist_with_upload',
		'avg_offer_cycle',
		'avg_profile_approval',
		'avg_reviewed',
		'avg_successful',
		'avg_unsuccessful',
		'avg_inviews'
	];

	const processData: IProcessItem[] = Object.entries(processRaw?.[0] ?? {})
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
				? t(normalizedKey as Parameters<typeof t>[0])
				: formatRecruitmentProcessKey({rawKey: key});

			return {
				label,
				avg_days: parseFloat(Number(days).toFixed(1))
			};
		});

	return {
		funnelData,
		processData,
		isLoading: isFunnelLoading || isProcessLoading
	};
};

export default useDashboardFunnelAnalytics;
