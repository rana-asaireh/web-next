import {useState, useMemo} from 'react';
import {useSearchParams} from 'next/navigation';
import {useLocale} from 'next-intl';
import {useFormContext, useWatch} from 'react-hook-form';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {
	IDashboardRecruitmentConversions,
	IRecruitmentCompareParams,
	IDashboardRecruitmentConversionsHookResult
} from '@dashboard/_lib/models/dashboard-recruitment-conversions.interface';
import {IDashboardFormData} from '@dashboard/_lib/models/dashboard.interface';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {DASHBOARD_ROUTES} from '@dashboard/_lib/constants/routes.constants';
import {buildRecruitmentConversionsQueryString} from '@dashboard/_lib/utils/dashboard-recruitment-conversions';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';

export const useDashboardRecruitmentConversions = (): IDashboardRecruitmentConversionsHookResult => {
	const searchParams = useSearchParams();
	const locale = useLocale();
	const {userLightData} = useCurrentUserContext();
	const [compareParams, setCompareParams] = useState<IRecruitmentCompareParams | null>(null);
	const {control} = useFormContext<IDashboardFormData>();
	const [rawRecruiters, rawJobs] = useWatch({control, name: ['rc_recruiters', 'rc_jobs']});
	const selectedRecruiters: string[] = (rawRecruiters as string[]) ?? [];
	const selectedJobs: string[] = (rawJobs as string[]) ?? [];
	const morePageUrl = getRouteWithLocale({route: DASHBOARD_ROUTES.RECRUITER_CONVERSIONS(userLightData?.type)});

	const queryString = useMemo(
		() =>
			buildRecruitmentConversionsQueryString({
				searchParams: searchParams ? new URLSearchParams(searchParams.toString()) : undefined,
				compareParams
			}),
		[searchParams, compareParams]
	);

	const {data, isLoading} = useKbFetch<IDashboardRecruitmentConversions>({
		url: `${API_LINKS.RECRUITMENT_CONVERSIONS}?${queryString}`
	});

	const handleCompare = () => {
		setCompareParams({recruiters: selectedRecruiters, job_posts: selectedJobs});
	};

	return {
		data,
		isLoading,
		locale,
		handleCompare,
		morePageUrl
	};
};

export default useDashboardRecruitmentConversions;
