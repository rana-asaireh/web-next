import {CANDIDATE_ROUTES} from '@search/_lib/constants/routes.constants';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {isAllowedToAccessCandidateSearch} from '@search/candidate/_guards/guard';
import {isAllowedToAccessCandidateSearchList} from '@search/candidate-search-list/_guards/guard';
import {IGuards} from '@auth/_lib/models/guard.interface';

export const SEARCH_GUARDS: IGuards = {
	[CANDIDATE_ROUTES.CANDIDATE_SEARCH]: (user: IUserFullData) =>
		isAllowedToAccessCandidateSearch({user}),
	[CANDIDATE_ROUTES.CANDIDATE_SEARCH_LIST]: (user: IUserFullData) =>
		isAllowedToAccessCandidateSearchList({user})
};
