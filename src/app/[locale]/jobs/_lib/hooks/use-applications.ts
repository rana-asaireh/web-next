import {Dispatch, SetStateAction, useState} from 'react';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {IJobApplication} from '@jobs/_lib/models/job-applications';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';

export const useApplications = (): {
	applicationData: IJobApplication | null;
	loading: boolean;
	error: string | null;
	setApplicationId: Dispatch<SetStateAction<string | undefined>>;
} => {
	const [applicationId, setApplicationId] = useState<string | undefined>(
		undefined
	);
	const {data, error} = useKbFetch<IJobApplication>({
		url: applicationId
			? `${JOBS_API_LINKS.GET_JOB_APPLICATION_BY_ID}`.replace(
				'{id}',
				applicationId
			)
			: '',
		shouldHitApi: !!applicationId
	});

	return {
		applicationData: data || null,
		loading: !data && !error && !!applicationId,
		error: error?.message || null,
		setApplicationId
	};
};
