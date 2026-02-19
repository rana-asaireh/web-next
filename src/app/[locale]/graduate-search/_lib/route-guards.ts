import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {IGuards} from '@auth/_lib/models/guard.interface';
import {isAllowedToAccessGraduateSearch} from '@graduate-search/_guards/guard';
import {GRADUATE_SEARCH_ROUTES} from '@graduates/_lib/constants/routes.constants';

export const GRADUATE_SEARCH_GUARDS: IGuards = {
	[GRADUATE_SEARCH_ROUTES.GRADUATE_SEARCH_LIST]: (user: IUserFullData) => isAllowedToAccessGraduateSearch({user})
};
