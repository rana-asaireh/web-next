import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {
	IAdminUserData,
	IUserFullData
} from '@users/_lib/models/user-data.interface';
import {isSiteEmployer, isSuperAdmin} from '@users/_lib/utils/user-type';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {hasPermissions, hasRoles} from '@users/_lib/utils/user-permissions';
import {FIXED_ROLES_KEYS} from '@users/_lib/constants/user-roles.constant';

export const JOBS_ONBOARDING_PERMISSIONS = {
	canViewSharedProfilesPage: ({
		user
	}: {
		user: IUserFullData;
	}): IKbProtectedItem => {
		const {permissions: userPermissions, can_receive_applicant} =
			(user as IAdminUserData) || {};

		return {
			isVisible:
				(hasRoles({
					userRoles: user.roles,
					requiredRoles: [FIXED_ROLES_KEYS.HIRING_MANAGER.key]
				}) &&
					can_receive_applicant) ||
				isSuperAdmin({userPermissions}) ||
				isSiteEmployer({user}) ||
				hasPermissions({
					requiredPermissions: [USER_PERMISSIONS.JOB_POST_TAB_VIEW],
					userPermissions
				})
		};
	},
	canViewSharedApplicantsPage: ({
		user
	}: {
		user: IUserFullData;
	}): IKbProtectedItem => {
		const {permissions: userPermissions} = user || {};

		return {
			requiredRoles: [
				FIXED_ROLES_KEYS.HIRING_MANAGER.key,
				FIXED_ROLES_KEYS.RECRUITER.key,
				FIXED_ROLES_KEYS.OFFICER.key
			],
			isVisible: isSuperAdmin({userPermissions}) || isSiteEmployer({user})
		};
	}
};
