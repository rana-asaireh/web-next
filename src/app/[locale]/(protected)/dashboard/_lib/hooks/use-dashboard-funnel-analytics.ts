import {useSearchParams} from 'next/navigation';
import {useFormContext, useWatch} from 'react-hook-form';
import {useLocale, useMessages, useTranslations} from 'next-intl';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {
	IFunnelAnalyticsItem,
	IRecruitmentProcessResponse
} from '@dashboard/_lib/models/dashboard-funnel-analytics.interface';
import {IUseDashboardFunnelAnalytics} from '@dashboard/_lib/models/dashboard-funnel-analytics.interface';
import {IDashboardFormData} from '@dashboard/_lib/models/dashboard.interface';
import {getFunnelData, getProcessData} from '@dashboard/_lib/utils/dashboard-funnel-analytics';
import {LanguagesAbbreviations} from '@bloovo/web-core/models';
import {cloneSearchParams} from '@core-adapter/_lib/utils/general';

export const useDashboardFunnelAnalytics = (): IUseDashboardFunnelAnalytics => {
	const searchParams = useSearchParams();
	const {control} = useFormContext<IDashboardFormData>();
	const templateId = useWatch({control, name: 'funnel_analytics_stage_template'});
	const t = useTranslations('dashboard');
	const locale = useLocale();
	const lang = locale.toUpperCase() as LanguagesAbbreviations;
	const messages = useMessages() as {dashboard?: Record<string, string>};

	const baseParams = cloneSearchParams({searchParams});
	if (templateId) baseParams.set('funnel_analytics_stage_template', templateId);
	const queryString = baseParams.toString();

	const {data: funnelRaw, isLoading: isFunnelLoading} = useKbFetch<IFunnelAnalyticsItem[]>({
		url: `${API_LINKS.FUNNEL_ANALYTICS}?${queryString}`
	});

	const funnelData = getFunnelData({funnelRaw, lang});

	const {data: processRaw, isLoading: isProcessLoading} = useKbFetch<IRecruitmentProcessResponse>({
		url: `${API_LINKS.RECRUITMENT_PROCESS}?${queryString}`
	});

	const processData = getProcessData({processRaw, messages, t});

	const exportUrl = templateId && !!funnelData.length ? `${API_LINKS.EXPORT_FUNNEL_ANALYTICS}?${queryString}` : null;

	return {
		funnelData,
		processData,
		isLoading: isFunnelLoading || isProcessLoading,
		exportUrl
	};
};

export default useDashboardFunnelAnalytics;
