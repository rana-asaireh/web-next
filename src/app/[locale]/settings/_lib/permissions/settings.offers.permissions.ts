import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';

export const SETTINGS_OFFERS_PERMISSIONS = {
	canViewOfferSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [
			USER_PERMISSIONS.OFFER_LETTER_LIST,
			USER_PERMISSIONS.OFFER_REQUISITION_CREATE,
			USER_PERMISSIONS.SALARY_SCALE_LEVELS_UPDATE,
			USER_PERMISSIONS.INTERNAL_BENCHMARK_LIST,
			USER_PERMISSIONS.SALARY_BENEFITS_LIST
		]
	}),
	canViewOfferLetterSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.OFFER_LETTER_LIST]
	}),
	canViewRoutingDocsSettingsPage: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {show_routing_docs} = websiteSettings || {};

		return {
			isVisible:
				hasPermissions({
					requiredPermissions: [USER_PERMISSIONS.ROUTING_DOC_LIST],
					userPermissions: user?.permissions
				}) && !!show_routing_docs
		};
	},
	canViewOfferRequisitionSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.OFFER_REQUISITION_CREATE]
	}),
	canViewSalaryRangeSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.SALARY_RANGE_LIST]
	}),
	canCreateSalaryRangeSettings: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.SALARY_RANGE_CREATE]
	}),
	canDeleteSalaryRangeSettings: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.SALARY_RANGE_DELETE]
	}),
	canUpdateSalaryRangeSettings: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.SALARY_RANGE_UPDATE]
	}),
	canViewSalaryBenefitsSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.SALARY_BENEFITS_LIST]
	}),
	canUpdateSalaryRangePositionSettings: ({
		user,
		websiteSettings
	}: {
		user?: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {enable_salary_position} = websiteSettings || {};

		return {
			isVisible:
				hasPermissions({
					requiredPermissions: [USER_PERMISSIONS.ROUTING_DOC_LIST],
					userPermissions: user?.permissions || []
				}) && !!enable_salary_position
		};
	}
};
