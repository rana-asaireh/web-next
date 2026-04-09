import {useState, useMemo} from 'react';
import {useSearchParams} from 'next/navigation';
import {useLocale} from 'next-intl';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {
	IDashboardRecruitmentConversions,
	IRecruitmentCompareParams,
	IJobRecord,
	IRecruiterOption,
	IDashboardRecruitmentConversionsHookResult
} from '@dashboard/_lib/models/dashboard-recruitment-conversions.interface';

export const useDashboardRecruitmentConversions = (): IDashboardRecruitmentConversionsHookResult => {
	const searchParams = useSearchParams();
	const locale = useLocale();
	const [compareParams, setCompareParams] = useState<IRecruitmentCompareParams | null>(null);
	const [selectedRecruiters, setSelectedRecruiters] = useState<string[]>([]);
	const [selectedJobs, setSelectedJobs] = useState<string[]>([]);

	const queryString = useMemo(() => {
		const base = new URLSearchParams(Array.from(searchParams?.entries() || []));
		if (compareParams) {
			compareParams.recruiters.forEach((id) => base.append('recruiters', id));
			compareParams.job_posts.forEach((id) => base.append('job_posts', id));
			base.set('limit', '3');
		}

		return base.toString();
	}, [searchParams, compareParams]);

	const {data, isLoading} = useKbFetch<IDashboardRecruitmentConversions>({
		url: `${API_LINKS.RECRUITMENT_CONVERSIONS}?${queryString}`,
		swrOptions: {revalidateOnMount: true}
	});

	const {data: recruitersRaw} = useKbFetch<{docs: IRecruiterOption[]}>({
		url: '/admins?role_key=recruiter&status=active&limit=200',
		swrOptions: {revalidateOnMount: true}
	});

	const {data: jobsRaw} = useKbFetch<{docs: IJobRecord[]}>({
		url: '/dashboard/jobs-titles?has_closed_vacancies=true&has_recruiters=true&limit=200',
		swrOptions: {revalidateOnMount: true}
	});

	const recruiterOptions = (recruitersRaw?.docs ?? []).map((recruiter) => ({
		value: recruiter._id,
		label: recruiter.full_name
	}));

	const jobOptions = (jobsRaw?.docs ?? []).map((job) => ({
		value: job._id,
		label: job.translations?.[locale.toUpperCase()]?.title || job.basic_details?.title || job._id
	}));

	const handleCompare = (recruiters: string[], jobPosts: string[]) => {
		setCompareParams({recruiters, job_posts: jobPosts});
	};

	return {
		data,
		isLoading,
		locale,
		recruiterOptions,
		jobOptions,
		selectedRecruiters,
		selectedJobs,
		setSelectedRecruiters,
		setSelectedJobs,
		handleCompare
	};
};

export default useDashboardRecruitmentConversions;
