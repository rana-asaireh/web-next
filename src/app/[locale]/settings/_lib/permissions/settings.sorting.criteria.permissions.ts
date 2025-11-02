import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {IUserFullData} from '@users/_lib/models/user-data.interface';

export const SETTINGS_SORTING_CRITERIA_PERMISSIONS = {
	canViewSortingCriteriaSettingsPage: ({
		user
	}: {
		user: IUserFullData;
	}): IKbProtectedItem => {
		const {permissions: userPermissions} = user || {};

		return {
			isVisible: hasPermissions({
				requiredPermissions: [USER_PERMISSIONS.SCORING_CRITERIA],
				userPermissions
			})
		};
	},

	canUpdateSortingCriteriaSettings: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.SCORING_CRITERIA]
	})
};
