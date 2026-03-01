import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {isScreenVisible} from '@system-admin/_lib/utils/screen-visibility';
import {SCREEN_KEYS} from '@system-admin/_lib/constants/screen-visibility';
import {hasPermissions} from '@users/_lib/utils/user-permissions';

export const COURSES_PERMISSIONS = {
	canViewCoursesListPage: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		return {
			isVisible:
				isScreenVisible({
					key: SCREEN_KEYS.COURSES_SCREEN,
					screenVisibility: websiteSettings?.screen_visibility
				}) &&
				hasPermissions({
					requiredPermissions: [USER_PERMISSIONS.COURSES_LIST],
					userPermissions: user.permissions
				})
		};
	},
	canCreateCourse: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.COURSES_CREATE]
		};
	},
	canUpdateCourse: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.COURSES_UPDATE]
		};
	},
	canDeleteCourse: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.COURSES_DELETE]
		};
	}
};
