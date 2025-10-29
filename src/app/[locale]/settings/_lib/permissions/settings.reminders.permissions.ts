import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {isEmployerSystem} from '@users/_lib/utils/user-type';
import {IUserFullData} from '@users/_lib/models/user-data.interface';

export const SETTINGS_REMINDERS_PERMISSIONS = {
	canViewRemindersSettings: ({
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
	},
	canCreateRemindersSettings: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.SLA_REMINDER_CREATE]
	}),
	canDeleteRemindersSettings: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.SLA_REMINDER_DELETE]
	}),
	canUpdateRemindersSettings: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.SLA_REMINDER_UPDATE]
	})
};
