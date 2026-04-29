import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {IGetFilterCustomizationTabsProps} from '@system-admin/_lib/models/customization.interface';
import {SYSTEM_ADMIN_CUSTOMIZATION_ROUTES} from '@system-admin/_lib/constants/routes.constants';
import {IKbTab} from '@bloovo/web-core/ui';

export function getFilterCustomizationTabs({t}: IGetFilterCustomizationTabsProps): IKbTab[] {
	return [
		{
			value: 'all-job',
			label: t('all_jobs'),
			path: getRouteWithLocale({
				route: SYSTEM_ADMIN_CUSTOMIZATION_ROUTES.ALL_JOB
			})
		},
		{
			value: 'my-job',
			label: t('my_jobs'),
			path: getRouteWithLocale({
				route: SYSTEM_ADMIN_CUSTOMIZATION_ROUTES.MY_JOB
			})
		}
	];
}

export default getFilterCustomizationTabs;
