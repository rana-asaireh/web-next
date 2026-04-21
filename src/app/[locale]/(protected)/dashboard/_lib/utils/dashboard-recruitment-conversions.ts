import {getFieldTranslation} from '@bloovo/web-core/utils';
import {formatDashboardDateParams} from '@dashboard/_lib/utils/dashboard';
import {
	IRecruitmentCompareParams,
	IRecruiterConversion,
	IFunnelAnalysisItem
} from '@dashboard/_lib/models/dashboard-recruitment-conversions.interface';

/**
 * Returns the Mantine background color token for a recruiter gradient bar segment by index.
 */
export const getRecruiterBarBgColor = ({index}: {index: number}): string => {
	const shade = Math.max(6 - index, 3);

	return `primary.${shade}`;
};

/**
 * Returns the text color for a recruiter bar segment — white on dark segments, dark on light segments.
 */
export const getRecruiterBarTextColor = ({index}: {index: number}): string => (index === 0 ? 'white' : 'dark.8');

export const buildRecruitmentConversionsQueryString = ({
	searchParams,
	compareParams,
	limit = '3'
}: {
	searchParams?: URLSearchParams;
	compareParams: IRecruitmentCompareParams | null;
	limit?: string;
}): string => {
	const base = formatDashboardDateParams(new URLSearchParams(Array.from(searchParams?.entries() || [])));
	base.set('limit', limit);
	if (compareParams) {
		compareParams.recruiters.forEach((id) => base.append('recruiters', id));
		compareParams.job_posts.forEach((id) => base.append('job_posts', id));
	}

	return base.toString();
};

export const getRecruiterBarBorderRadius = ({
	isFirst,
	isLast,
	isRTL
}: {
	isFirst: boolean;
	isLast: boolean;
	isRTL: boolean;
}): string => {
	if (isFirst) return isRTL ? '0 6px 6px 0' : '6px 0 0 6px';
	if (isLast) return isRTL ? '6px 0 0 6px' : '0 6px 6px 0';

	return '0';
};

export const getJobTitle = ({item, locale}: {item: IRecruiterConversion; locale: string}): string => {
	const {job_post} = item;
	const lang = locale.toUpperCase();

	return job_post?.translations?.[lang]?.title || job_post?.basic_details?.title || '';
};

export const getStageName = ({funnelItem, locale}: {funnelItem: IFunnelAnalysisItem; locale: string}): string => {
	const {stage} = funnelItem;

	return getFieldTranslation({field: stage, locale: locale.toUpperCase()});
};
