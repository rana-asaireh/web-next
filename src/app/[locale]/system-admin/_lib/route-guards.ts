import {IGuards} from '@auth/_lib/models/guard.interface';
import {SYSTEM_ADMIN_ROUTES} from '@system-admin/_lib/constants/routes.constants';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {isAllowedToAccessCurrencyExchangePage} from '@system-admin/currency-exchange/_guard/guard';
import {isAllowedToAccessScreenVisibilityPage} from '@system-admin/screen-visibility/_guard/guard';

export const SYSTEM_ADMIN_GUARDS: IGuards = {
	[SYSTEM_ADMIN_ROUTES.SCREEN_VISIBILITY]: (user: IUserFullData) => isAllowedToAccessScreenVisibilityPage({user}),
	[SYSTEM_ADMIN_ROUTES.CURRENCY_RATES]: (user: IUserFullData) => isAllowedToAccessCurrencyExchangePage({user})
};
