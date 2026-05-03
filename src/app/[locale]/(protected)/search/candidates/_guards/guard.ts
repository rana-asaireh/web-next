import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {CANDIDATES_SEARCH_PERMISSIONS} from '@search/_lib/permissions/search.permissions';

export const isAllowedToAccessCandidatesSearchPage = ({user}: {user: IUserFullData}): boolean => {
	const {isVisible} = CANDIDATES_SEARCH_PERMISSIONS.canViewCandidatesSearchPage({user});

	return !!isVisible;
};
