import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {IGuards} from '@auth/_lib/models/guard.interface';
import {GRADUATES_ROUTES} from '@graduates/_lib/constants/routes.constants';
import {isAllowedToAccessGraduateSearchPage} from '@graduates/_guards/guard';

export const GRADUATE_SEARCH_GUARDS: IGuards = {
	[GRADUATES_ROUTES.list]: (user: IUserFullData) => isAllowedToAccessGraduateSearchPage({user})
};
