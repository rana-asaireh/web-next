import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {IUserData} from '@users/_lib/models/user-data.interface';
import {BENEFITS_AND_DEDUCTIONS_PERMISSIONS} from '@settings/_lib/permissions/settings.benefits-and-deductions.permissions';

/**
 * Checks if the user is allowed to access the benefits and deductions update page
 * based on user permissions.
 *
 * @param {object} params - The parameters including user.
 * @returns {boolean} - Returns true if the user is allowed to update benefits and deductions.
 */
export const isAllowedToAccessBenefitsAndDeductionsUpdate = ({user}: {user: IUserData}): boolean => {
	if (!user || !user?.permissions) return false;
	const {permissions} = user;

	return hasPermissions({
		requiredPermissions:
			BENEFITS_AND_DEDUCTIONS_PERMISSIONS.canUpdateBenefitsAndDeductions().requiredPermissions ?? [],
		userPermissions: permissions
	});
};
