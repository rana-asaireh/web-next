import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {IUserData} from '@users/_lib/models/user-data.interface';
import {BENEFITS_AND_DEDUCTIONS_PERMISSIONS} from '@settings/_lib/permissions/settings.benefits-and-deductions.permissions';

/**
 * Checks if the user is allowed to access the benefits and deductions list page
 * based on user permissions.
 *
 * @param {object} params - The parameters including user.
 * @returns {boolean} - Returns true if the user is allowed to access benefits and deductions list.
 */
export const isAllowedToAccessBenefitsAndDeductionsList = ({user}: {user: IUserData}): boolean => {
	if (!user || !user?.permissions) return false;
	const {permissions: userPermissions} = user;

	return hasPermissions({
		requiredPermissions:
			BENEFITS_AND_DEDUCTIONS_PERMISSIONS.canViewBenefitsAndDeductionsPage().requiredPermissions ?? [],
		userPermissions
	});
};
