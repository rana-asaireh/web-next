import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {IJobDoc} from '@jobs/_lib/models/job-doc';
import useJbFetch from '@hooks/use-jb-fetch';
import {JOB_STATUS} from '@jobs/_lib/constants/constants';

export const useJobs = ({
	jobPostId
}: {
	jobPostId?: string;
}): {
	jobPostData: IJobDoc | null;
	loading: boolean;
	error: string | null;
	isJobStatusDraft: boolean;
} => {
	const {data, error, isLoading} = useJbFetch<{data: IJobDoc}>({
		url: jobPostId
			? `${JOBS_API_LINKS.GET_JOB_BY_ID}`.replace('{id}', jobPostId)
			: ''
	});

	const isJobStatusDraft = data?.data?.jobStatus?.name === JOB_STATUS.DRAFT;

	return {
		jobPostData: data?.data || null,
		loading: !data && !error && isLoading,
		error: error?.message || null,
		isJobStatusDraft
	};
};
