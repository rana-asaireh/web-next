import {HIRING_PROCESS_API_LINKS} from '@jobs/_lib/constants/apis';
import {useParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {ITeamFeed} from '../models/team-feed';

export const useTeamFeeds = (): {
	teamFeeds: ITeamFeed[] | null;
	loading: boolean;
	error: string | null;
} => {
	const params = useParams();
	const applicationId = params?.['application-id'];

	const fetchUrl = applicationId
		? `${HIRING_PROCESS_API_LINKS.GET_TEAM_FEEDS}?jobApplication=${applicationId as string}`
		: '';

	const {data, error, isLoading} = useKbFetch<ITeamFeed[]>({url: fetchUrl});

	return {
		teamFeeds: data || null,
		loading: isLoading,
		error: error?.message || null
	};
};
