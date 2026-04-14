import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {hasPermissions} from '@users/_lib/utils/user-permissions';

export const SETTINGS_OFFERS_PERMISSIONS = {
	canViewOfferSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [
			USER_PERMISSIONS.OFFER_LETTER_LIST,
			USER_PERMISSIONS.OFFER_LETTER_UPDATE,
			USER_PERMISSIONS.OFFER_LETTER_CREATE,
			USER_PERMISSIONS.OFFER_REQUISITION_CREATE,
			USER_PERMISSIONS.SALARY_SCALE_LEVELS_UPDATE,
			USER_PERMISSIONS.INTERNAL_BENCHMARK_LIST,
			USER_PERMISSIONS.SALARY_BENEFITS_LIST,
			USER_PERMISSIONS.ROUTING_DOC_CREATE,
			USER_PERMISSIONS.ROUTING_DOC_UPDATE,
			USER_PERMISSIONS.ROUTING_DOC_LIST,
			USER_PERMISSIONS.SALARY_SCALE_LEVEL_LIST,
			USER_PERMISSIONS.SALARY_RANGE_LIST
		]
	}),
	canViewOfferRequisitionSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.OFFER_REQUISITION_CREATE]
	}),
	canViewDynamicDocumentsSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.DYNAMIC_DOCUMENT_LIST]
	}),
	canCreateDynamicDocumentsSettings: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.DYNAMIC_DOCUMENT_CREATE]
	}),
	canUpdateDynamicDocumentsSettings: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.DYNAMIC_DOCUMENT_UPDATE]
	}),
	canDeleteDynamicDocumentsSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.DYNAMIC_DOCUMENT_DELETE]
	}),
	canCreateRoutingDocsSettings: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.ROUTING_DOC_CREATE]
	}),
	canUpdateRoutingDocsSettings: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.ROUTING_DOC_UPDATE]
	}),
	canDeleteRoutingDocs: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.ROUTING_DOC_DELETE]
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
	canUpdateRoutingDocs: ({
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
					requiredPermissions: [USER_PERMISSIONS.ROUTING_DOC_UPDATE],
					userPermissions: user?.permissions
				}) && !!show_routing_docs
		};
	},
	canCreateRoutingDocs: ({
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
					requiredPermissions: [USER_PERMISSIONS.ROUTING_DOC_CREATE],
					userPermissions: user?.permissions
				}) && !!show_routing_docs
		};
	},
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
					requiredPermissions: [USER_PERMISSIONS.SALARY_RANGE_UPDATE],
					userPermissions: user?.permissions || []
				}) && !!enable_salary_position
		};
	},
	canViewOfferLetterSettingsPage: ({user}: {user: IUserFullData}): IKbProtectedItem => {
		return {
			isVisible: hasPermissions({
				requiredPermissions: [USER_PERMISSIONS.OFFER_LETTER_LIST],
				userPermissions: user?.permissions
			})
		};
	},
	canCreateOffersLetterSettings: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.OFFER_LETTER_CREATE]
	}),
	canUpdateOffersLetterSettings: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.OFFER_LETTER_UPDATE]
	}),
	canDeleteOffersLetterSettings: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.OFFER_LETTER_DELETE]
	}),
	canViewSalaryScaleStructurePage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.SALARY_SCALE_LEVELS_UPDATE]
	}),
	// Salary Scale Units Permissions
	canViewSalaryScaleUnitsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.SALARY_SCALE_UNITS_LIST]
	}),
	canCreateSalaryScaleUnits: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.SALARY_SCALE_UNITS_CREATE]
	}),
	canUpdateSalaryScaleUnits: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.SALARY_SCALE_UNITS_UPDATE]
	}),
	canDeleteSalaryScaleUnits: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.SALARY_SCALE_UNITS_DELETE]
	}),
	canUpdateSalaryScaleStructure: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.SALARY_SCALE_LEVELS_UPDATE]
	})
};
