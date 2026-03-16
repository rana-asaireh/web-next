import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {SCREEN_KEYS} from '@system-admin/_lib/constants/screen-visibility';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {isScreenVisible} from '@system-admin/_lib/utils/screen-visibility';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {FIXED_ROLES_KEYS} from '@users/_lib/constants/user-roles.constant';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {hasPermissions, hasRoles} from '@users/_lib/utils/user-permissions';

export const CANDIDATE_SEARCH_PERMISSIONS = {
	canViewCandidateSearchPage: ({
		websiteSettings,
		user
	}: {
		websiteSettings?: IWebsiteSettings;
		user?: IUserFullData;
	}): IKbProtectedItem => {
		const {screen_visibility} = websiteSettings || {};

		return {
			requiredPermissions: [USER_PERMISSIONS.CANDIDATE_SEARCH_LIST],
			requiredRoles: [FIXED_ROLES_KEYS.RECRUITER.key],
			isVisible:
				isScreenVisible({screenVisibility: screen_visibility, key: SCREEN_KEYS.CANDIDATES_SEARCH}) &&
				(hasPermissions({
					requiredPermissions: [USER_PERMISSIONS.CANDIDATE_SEARCH_LIST],
					userPermissions: user?.permissions || []
				}) ||
					hasRoles({userRoles: user?.roles || [], requiredRoles: [FIXED_ROLES_KEYS.RECRUITER.key]}))
		};
	}
};
