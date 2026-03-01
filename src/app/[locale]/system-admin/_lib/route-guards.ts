import {IGuards} from '@auth/_lib/models/guard.interface';
import {SYSTEM_ADMIN_ROUTES} from './constants/routes.constants';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {isAllowedToAccessScreenVisibilityPage} from '@system-admin/screen-visibility/_guard/guard';

export const SYSTEM_ADMIN_GUARDS: IGuards = {
	[SYSTEM_ADMIN_ROUTES.SCREEN_VISIBILITY]: (user: IUserFullData) => isAllowedToAccessScreenVisibilityPage({user})
};
