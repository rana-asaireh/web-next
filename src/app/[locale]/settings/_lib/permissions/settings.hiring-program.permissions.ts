import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {hasPermissions} from '@users/_lib/utils/user-permissions';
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
			isVisible:
				!!hiring_program_enabled &&
				hasPermissions({
					requiredPermissions: [USER_PERMISSIONS.HIRING_PROGRAM_LIST],
					userPermissions
				})
		};
	},
	canCreateHiringProgram: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.HIRING_PROGRAM_CREATE]
		};
	},
	canUpdateHiringProgram: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.HIRING_PROGRAM_UPDATE]
		};
	},
	canDeleteHiringProgram: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.HIRING_PROGRAM_DELETE]
		};
	}
};
