import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {
	isEmployerSystem,
	isSiteMangerSystem
} from '@users/_lib/utils/user-type';

export const SETTINGS_NOTIFICATIONS_PERMISSIONS = {
	canViewAlertTemplatesSettingsPage: ({
		user
	}: {
		user: IUserFullData;
	}): IKbProtectedItem => {
		const {permissions: userPermissions} = user || {};

		return {
			isVisible:
				hasPermissions({
					requiredPermissions: [
						USER_PERMISSIONS.EMAIL_TEMPLATES_LIST
					],
					userPermissions
				}) && !isEmployerSystem({user})
		};
	},
	canViewJobTemplatesSettingsPage: ({
		user
	}: {
		user: IUserFullData;
	}): IKbProtectedItem => {
		const {permissions: userPermissions} = user || {};

		return {
			isVisible:
				hasPermissions({
					requiredPermissions: [USER_PERMISSIONS.JOB_TEMPLATES_LIST],
					userPermissions
				}) && !isSiteMangerSystem({user})
		};
	},
	canViewRemindersSettingsPage: ({
		user
	}: {
		user: IUserFullData;
	}): IKbProtectedItem => {
		const {permissions: userPermissions} = user || {};

		return {
			isVisible:
				hasPermissions({
					requiredPermissions: [USER_PERMISSIONS.SLA_REMINDER_LIST],
					userPermissions
				}) && !isEmployerSystem({user})
		};
	}
};
