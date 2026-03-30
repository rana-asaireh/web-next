import {IGuards} from '@auth/_lib/models/guard.interface';
import {SYSTEM_ADMIN_ROUTES} from '@system-admin/_lib/constants/routes.constants';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {isAllowedToAccessTechnicalSupportPage} from '@system-admin/technical-support/_guard/guard';

export const SYSTEM_ADMIN_GUARDS: IGuards = {
	[SYSTEM_ADMIN_ROUTES.TECHNICAL_SUPPORT]: (user: IUserFullData) => isAllowedToAccessTechnicalSupportPage({user})
};
