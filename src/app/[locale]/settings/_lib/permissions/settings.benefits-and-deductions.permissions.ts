import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {hasPermissions} from '@users/_lib/utils/user-permissions';

export const BENEFITS_AND_DEDUCTIONS_PERMISSIONS = {
	canViewBenefitsAndDeductionsListPage: ({user}: {user?: IUserFullData}): IKbProtectedItem => {
		return {
			isVisible: hasPermissions({
				requiredPermissions: [USER_PERMISSIONS.SALARY_BENEFITS_LIST],
				userPermissions: user?.permissions || []
			})
		};
	},
	canCreateBenefitsAndDeductionsPage: ({user}: {user?: IUserFullData}): IKbProtectedItem => {
		return {
			isVisible: hasPermissions({
				requiredPermissions: [USER_PERMISSIONS.SALARY_BENEFITS_CREATE],
				userPermissions: user?.permissions || []
			})
		};
	},
	canUpdateBenefitsAndDeductionsPage: ({user}: {user?: IUserFullData}): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.SALARY_BENEFITS_UPDATE],
			isVisible: hasPermissions({
				requiredPermissions: [USER_PERMISSIONS.SALARY_BENEFITS_UPDATE],
				userPermissions: user?.permissions || []
			})
		};
	},
	canDeleteBenefitsAndDeductions: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.SALARY_BENEFITS_DELETE]
		};
	},
	canViewCombinedBenefit: ({user}: {user?: IUserFullData}): IKbProtectedItem => {
		return {
			isVisible: hasPermissions({
				requiredPermissions: [USER_PERMISSIONS.SALARY_BENEFITS_COMBINED],
				userPermissions: user?.permissions || []
			})
		};
	}
};
