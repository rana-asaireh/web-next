import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {FIXED_ROLES_KEYS} from '@users/_lib/constants/user-roles.constant';

export const CANDIDATE_SEARCH_PERMISSIONS = {
	canViewCandidateSearchPage: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.CANDIDATE_SEARCH_LIST],
			requiredRoles: [FIXED_ROLES_KEYS.RECRUITER.key]
		};
	}
};
