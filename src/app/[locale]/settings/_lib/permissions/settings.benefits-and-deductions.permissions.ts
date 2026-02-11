import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';

export const BENEFITS_AND_DEDUCTIONS_PERMISSIONS = {
	canViewBenefitsAndDeductionsPage: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.SALARY_BENEFITS_LIST]
		};
	},
	canCreateBenefitsAndDeductions: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.SALARY_BENEFITS_CREATE]
		};
	},
	canUpdateBenefitsAndDeductions: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.SALARY_BENEFITS_UPDATE]
		};
	},
	canDeleteBenefitsAndDeductions: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.SALARY_BENEFITS_DELETE]
		};
	}
};
