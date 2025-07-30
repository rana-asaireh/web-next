import {HIRING_PROCESS_API_LINKS} from '@jobs/_lib/constants/apis';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {useParams} from 'next/navigation';
import {IRatings} from '../models/rating';
import {Errors} from '@bloovo/web-core/models';

export const useRatings = (): {
	ratings: IRatings | null;
	loading: boolean;
	error: Errors | null;
} => {
	const params = useParams();
	const applicationId = params?.['application-id'];
	const {data, isLoading, error} = useKbFetch<IRatings>({
		url: `${HIRING_PROCESS_API_LINKS.GET_RATINGS}?jobApplication=${applicationId}`,
		shouldHitApi: !!applicationId
	});

	return {
		ratings: data || null,
		loading: isLoading,
		error: error || null
	};
};
