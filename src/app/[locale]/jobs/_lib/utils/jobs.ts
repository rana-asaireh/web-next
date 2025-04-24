import {IJobDoc} from '@jobs/_lib/models/job-doc';
import {mutate} from 'swr';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';

export const revalidateJobPost = ({
	jobPost
}: {
	jobPost: IJobDoc | null;
}): void => {
	mutate(
		`${JOBS_API_LINKS.GET_JOB_BY_ID}`.replace(
			'{id}',
			jobPost?._id as string
		)
	);
};
