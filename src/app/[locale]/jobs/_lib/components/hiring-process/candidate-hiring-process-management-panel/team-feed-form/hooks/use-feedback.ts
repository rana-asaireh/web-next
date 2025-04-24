import {useState, useCallback} from 'react';
import {HIRING_PROCESS_API_LINKS} from '@jobs/_lib/constants/apis';
import {useParams} from 'next/navigation';
import {jbFetch} from '@/core/utils/http/jb-fetch';
import {
	revalidateJobApplication,
	revalidateTeamFeeds
} from '@jobs/_lib/utils/hiring-process/hiring-process';
import useError from '@/core/hooks/use-error';
import {Errors} from '@/core/models/error.class';

const useFeedback = (): {
	createFeedback: (feedback: string) => Promise<void>;
	isLoading: boolean;
	error: Errors | null;
} => {
	const params = useParams();
	const applicationId = params?.['application-id'];
	const {error, setErrors, resetErrors} = useError();
	const [isLoading, setIsLoading] = useState(false);

	const createFeedback = useCallback(
		async (feedback: string) => {
			resetErrors();
			setIsLoading(true);

			try {
				await jbFetch(`${HIRING_PROCESS_API_LINKS.CREATE_TEAM_FEED}`, {
					method: 'POST',
					payload: {
						feedback,
						jobApplication: applicationId
					}
				});
			} catch (error) {
				setErrors(error as Errors);
			} finally {
				revalidateTeamFeeds({applicationId: applicationId as string});
				revalidateJobApplication({
					applicationId: applicationId as string
				});
				setIsLoading(false);
			}
		},
		[applicationId]
	);

	return {
		createFeedback,
		isLoading,
		error
	};
};

export default useFeedback;
