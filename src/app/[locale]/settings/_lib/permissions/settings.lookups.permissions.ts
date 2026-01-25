import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {isEmployerSystem, isSiteManager, isSiteMangerSystem} from '@users/_lib/utils/user-type';

const LOOKUP_PERMISSION_KEY_ALIASES: Record<string, string> = {
	'company-types': 'company_type',
	'company-sizes': 'company_size',
	'company-classifications': 'company_classification'
};

const getLookupPermissionKey = ({lookupKey}: {lookupKey?: string}): string | undefined => {
	if (!lookupKey) return undefined;

	return LOOKUP_PERMISSION_KEY_ALIASES[lookupKey] ?? lookupKey;
};

const getRequiredPermissions = ({
	lookupKey,
	action
}: {
	lookupKey?: string;
	action: 'create' | 'update' | 'delete';
}): string[] => {
	const normalizedLookupKey = getLookupPermissionKey({lookupKey});
	if (!normalizedLookupKey) return [USER_PERMISSIONS.SUPER_ADMIN];

	const permissionKey = `${normalizedLookupKey}_${action}`.toUpperCase();
	const permissionsRecord = USER_PERMISSIONS as unknown as Record<string, string>;
	const permissionValue = permissionsRecord[permissionKey];

	return permissionValue ? [permissionValue] : [USER_PERMISSIONS.SUPER_ADMIN];
};

/* ------------------------------------------------------------------
 *     MAIN SETTINGS LOOKUPS PERMISSIONS (page-level visibility)
 * ------------------------------------------------------------------ */
export const SETTINGS_LOOKUPS_PERMISSIONS = {
	canViewLookupsValuesPage: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {permissions} = user || {};

		return {
			isVisible:
				hasPermissions({
					requiredPermissions: [USER_PERMISSIONS.DROPDOWN_VALUES_LIST],
					userPermissions: permissions
				}) &&
				(!websiteSettings?.multi_employer_enabled || !isEmployerSystem({user}))
		};
	},

	canViewCompaniesSettingsPage: ({websiteSettings}: {websiteSettings?: IWebsiteSettings}): IKbProtectedItem => {
		const {enable_share_with_client} = websiteSettings || {};

		return {
			isVisible: !!enable_share_with_client
		};
	},

	canViewMultiEmployerSettingsPage: ({user}: {user: IUserFullData}): IKbProtectedItem => ({
		isVisible: isSiteManager({user}) && isSiteMangerSystem({user})
	}),

	canViewContractTypeSettingsPage: ({websiteSettings}: {websiteSettings?: IWebsiteSettings}): IKbProtectedItem => {
		const {enable_contract_type} = websiteSettings || {};

		return {
			isVisible: !!enable_contract_type
		};
	},

	canViewExpectedMonthlySalarySettingsPage: ({
		websiteSettings
	}: {
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {upload_cv_expected_salary_percentage_range_enabled} = websiteSettings || {};

		return {
			isVisible: !!upload_cv_expected_salary_percentage_range_enabled
		};
	}
};

/* ------------------------------------------------------------------
 *     GENERIC CRUD BUILDER (reusable)
 * ------------------------------------------------------------------ */
/**
 * Generates CRUD permission arrays for a lookup module.
 *
 * Notes:
 * - `lookupKey` should match the permission prefix (e.g. `company_type` → `COMPANY_TYPE_CREATE`).
 * - For some routes, `lookupKey` may come as a kebab-case lookup value (e.g. `company-types`),
 *   so we alias it to the expected permission prefix.
 */
export const buildLookupPermissionMethods = ({
	lookupKey
}: {
	lookupKey?: string;
}): {
	canAddLookupItem: () => IKbProtectedItem;
	canEditLookupItem: () => IKbProtectedItem;
	canDeleteLookupItem: () => IKbProtectedItem;
} => ({
	canAddLookupItem: (): IKbProtectedItem => {
		return {
			requiredPermissions: getRequiredPermissions({lookupKey, action: 'create'})
		};
	},
	canEditLookupItem: (): IKbProtectedItem => {
		return {
			requiredPermissions: getRequiredPermissions({lookupKey, action: 'update'})
		};
	},
	canDeleteLookupItem: (): IKbProtectedItem => {
		return {
			requiredPermissions: getRequiredPermissions({lookupKey, action: 'delete'})
		};
	}
});
