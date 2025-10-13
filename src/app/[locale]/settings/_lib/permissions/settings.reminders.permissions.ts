import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';

export const SETTINGS_REMINDERS_PERMISSIONS = {
	canViewRemindersSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.SLA_REMINDER_LIST]
	}),
	canCreateRemindersSettings: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.SLA_REMINDER_CREATE]
	}),
	canDeleteRemindersSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.SLA_REMINDER_DELETE]
	}),
	canUpdateRemindersSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.SLA_REMINDER_UPDATE]
	})
};
