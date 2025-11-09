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
			USER_PERMISSIONS.SALARY_BENEFITS_LIST,
			USER_PERMISSIONS.ROUTING_DOC_CREATE,
			USER_PERMISSIONS.ROUTING_DOC_UPDATE,
			USER_PERMISSIONS.ROUTING_DOC_LIST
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
	canUpdateRoutingDocsSettingsPage: ({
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
	canCreateRoutingDocsSettingsPage: ({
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
	canCreateRoutingDocsSettings: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.ROUTING_DOC_CREATE]
	}),
	canUpdateRoutingDocsSettings: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.ROUTING_DOC_UPDATE]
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
	})
};
