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

export const useDashboardRecruitmentConversions = (): IDashboardRecruitmentConversionsHookResult => {
	const searchParams = useSearchParams();
	const locale = useLocale();
	const {userLightData} = useCurrentUserContext();
	const [compareParams, setCompareParams] = useState<IRecruitmentCompareParams | null>(null);

	const {control} = useFormContext<IDashboardFormData>();
	const selectedRecruiters = (useWatch({control, name: 'rc_recruiters'}) as string[]) ?? [];
	const selectedJobs = (useWatch({control, name: 'rc_jobs'}) as string[]) ?? [];

	const morePageUrl = DASHBOARD_ROUTES.RECRUITER_CONVERSIONS(userLightData?.type);

	const queryString = useMemo(() => {
		const base = new URLSearchParams(Array.from(searchParams?.entries() || []));
		base.set('limit', '3');
		if (compareParams) {
			compareParams.recruiters.forEach((id) => base.append('recruiters', id));
			compareParams.job_posts.forEach((id) => base.append('job_posts', id));
		}

		return base.toString();
	}, [searchParams, compareParams]);

	const {data, isLoading} = useKbFetch<IDashboardRecruitmentConversions>({
		url: `${API_LINKS.RECRUITMENT_CONVERSIONS}?${queryString}`,
		swrOptions: {revalidateOnMount: true}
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
