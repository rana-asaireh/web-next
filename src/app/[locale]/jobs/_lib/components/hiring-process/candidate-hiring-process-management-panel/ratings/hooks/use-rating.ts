import {HIRING_PROCESS_API_LINKS} from '@jobs/_lib/constants/apis';
import useJbFetch from '@hooks/use-jb-fetch';
import {useParams} from 'next/navigation';
import {IRatings} from '../models/rating';
import {Errors} from '@/core/models/error.class';

export const useRatings = (): {
	ratings: IRatings | null;
	loading: boolean;
	error: Errors | null;
} => {
	const params = useParams();
	const applicationId = params?.['application-id'];
	const {data, isLoading, error} = useJbFetch<IRatings>({
		url: `${HIRING_PROCESS_API_LINKS.GET_RATINGS}?jobApplication=${applicationId}`,
		shouldHitApi: !!applicationId
	});

	return {
		ratings: data || null,
		loading: isLoading,
		error: error || null
	};
};
