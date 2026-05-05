import {CANDIDATE_ROUTES} from '@search/_lib/constants/routes.constants';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {IGuards} from '@auth/_lib/models/guard.interface';
import {isAllowedToAccessCandidatesSearchPage} from '@search/candidates/_guards/guard';

export const SEARCH_GUARDS: IGuards = {
	[CANDIDATE_ROUTES.CANDIDATE_SEARCH_LIST]: (user: IUserFullData) => isAllowedToAccessCandidatesSearchPage({user})
};
