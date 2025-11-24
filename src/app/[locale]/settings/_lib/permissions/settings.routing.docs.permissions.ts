import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';

export const SETTINGS_ROUTING_DOCS_PERMISSIONS = {
	canCreateRoutingDocsSettings: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.ROUTING_DOC_CREATE]
	}),
	canUpdateRoutingDocsSettings: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.ROUTING_DOC_UPDATE]
	}),
	canDeleteRoutingDocsSettingsPage: (): IKbProtectedItem => ({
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
	}
};
