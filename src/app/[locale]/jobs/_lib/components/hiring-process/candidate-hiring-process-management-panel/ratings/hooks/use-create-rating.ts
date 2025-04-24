import {useState, useCallback} from 'react';
import {HIRING_PROCESS_API_LINKS} from '@jobs/_lib/constants/apis';
import {useParams} from 'next/navigation';
import {jbFetch} from '@/core/utils/http/jb-fetch';
import useError from '@/core/hooks/use-error';
import {Errors} from '@/core/models/error.class';
import {
	revalidateApplicationsList,
	revalidateJobApplication,
	revalidateRatings
} from '@/app/[locale]/jobs/_lib/utils/hiring-process/hiring-process';

const useCreateRating = (): {
	createRating: (rating: {rating: number; comment: string}) => Promise<void>;
	isLoading: boolean;
	error: Errors | null;
} => {
	const params = useParams();
	const applicationId = params?.['application-id'];
	const [isLoading, setIsLoading] = useState(false);
	const {error, setErrors, resetErrors} = useError();

	const createRating = useCallback(
		async (rating: {rating: number; comment: string}) => {
			resetErrors();
			setIsLoading(true);

			try {
				await jbFetch(`${HIRING_PROCESS_API_LINKS.CREATE_RATING}`, {
					method: 'POST',
					payload: {
						...rating,
						jobApplication: applicationId
					}
				});
			} catch (error) {
				setErrors(error as Errors);
			} finally {
				revalidateApplicationsList();
				revalidateRatings({applicationId: applicationId as string});
				revalidateJobApplication({
					applicationId: applicationId as string
				});
				setIsLoading(false);
			}
		},
		[applicationId]
	);

	return {
		createRating,
		isLoading,
		error
	};
};

export default useCreateRating;
