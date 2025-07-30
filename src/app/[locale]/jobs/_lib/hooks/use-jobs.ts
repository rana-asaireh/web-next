import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {IJobDoc} from '@jobs/_lib/models/job-doc';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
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
	const {data, error, isLoading} = useKbFetch<{data: IJobDoc}>({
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
