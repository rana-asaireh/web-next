import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {isEmployerSystem, isSiteManager, isSiteMangerSystem} from '@users/_lib/utils/user-type';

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

	canViewReferralRelationshipSettingsPage: ({
		websiteSettings
	}: {
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {show_referred_candidates_from_candidate_side} = websiteSettings || {};

		return {
			isVisible: !!show_referred_candidates_from_candidate_side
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
		const requiredPermissions = [(USER_PERMISSIONS as Record<string, string>)[`${lookupKey}_create`.toUpperCase()]];

		return {
			requiredPermissions: lookupKey ? requiredPermissions : [USER_PERMISSIONS.SUPER_ADMIN]
		};
	},
	canEditLookupItem: (): IKbProtectedItem => {
		const requiredPermissions = [(USER_PERMISSIONS as Record<string, string>)[`${lookupKey}_update`.toUpperCase()]];

		return {
			requiredPermissions: lookupKey ? requiredPermissions : [USER_PERMISSIONS.SUPER_ADMIN]
		};
	},
	canDeleteLookupItem: (): IKbProtectedItem => {
		const requiredPermissions = [(USER_PERMISSIONS as Record<string, string>)[`${lookupKey}_delete`.toUpperCase()]];

		return {
			requiredPermissions: lookupKey ? requiredPermissions : [USER_PERMISSIONS.SUPER_ADMIN]
		};
	}
});
