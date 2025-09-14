import {CANDIDATE_ROUTES} from '@search/_lib/constants/constants';
import {IUserLightDataWithPermissions} from '@users/_lib/models/user-data.interface';
import {isAllowedToAccessCandidateSearch} from '@search/candidate/_guards/guard';
import {isAllowedToAccessCandidateSearchList} from '@search/candidate-search-list/_guards/guard';
import {IGuards} from '@auth/_lib/models/guard.interface';

export const SEARCH_GUARDS: IGuards = {
	[CANDIDATE_ROUTES.CANDIDATE_SEARCH]: (
		user: IUserLightDataWithPermissions
	) => isAllowedToAccessCandidateSearch({user}),
	[CANDIDATE_ROUTES.CANDIDATE_SEARCH_LIST]: (
		user: IUserLightDataWithPermissions
	) => isAllowedToAccessCandidateSearchList({user})
};
