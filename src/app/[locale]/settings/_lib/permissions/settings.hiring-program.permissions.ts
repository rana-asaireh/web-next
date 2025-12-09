import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {hasSuperAdminPermission} from '@users/_lib/utils/user-permissions';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';

export const SETTINGS_HIRING_PROGRAM_PERMISSIONS = {
	canViewHiringProgramsSettingsPage: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {permissions: userPermissions} = user || {};
		const {hiring_program_enabled} = websiteSettings || {};

		return {
			isVisible: !!hiring_program_enabled && hasSuperAdminPermission({userPermissions}),
			requiredPermissions: [USER_PERMISSIONS.SUPER_ADMIN]
		};
	},
	canCreateUpdateDeleteHiringProgram: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.SUPER_ADMIN]
		};
	}
};
