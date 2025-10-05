import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {
	isEmployerSystem,
	isSiteManager,
	isSiteMangerSystem
} from '@users/_lib/utils/user-type';

export const SETTINGS_DROPDOWN_PERMISSIONS = {
	canViewDropdownValuesPage: ({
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
					requiredPermissions: [
						USER_PERMISSIONS.DROPDOWN_VALUES_LIST
					],
					userPermissions: permissions
				}) &&
				(!websiteSettings?.multi_employer_enabled ||
					!isEmployerSystem({user}))
		};
	},
	canViewExpectedMonthlySalarySettingsPage: ({
		websiteSettings
	}: {
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {upload_cv_expected_salary_percentage_range_enabled} =
			websiteSettings || {};

		return {
			isVisible: !!upload_cv_expected_salary_percentage_range_enabled
		};
	},
	canViewCompaniesSettingsPage: ({
		websiteSettings
	}: {
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {ENABLE_SHARE_WTIH_CLIENT_KEY} = websiteSettings || {};

		return {
			isVisible: !!ENABLE_SHARE_WTIH_CLIENT_KEY
		};
	},
	canViewContractTypeSettingsPage: ({
		websiteSettings
	}: {
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {enable_contract_type} = websiteSettings || {};

		return {
			isVisible: !!enable_contract_type
		};
	},
	canViewInternalDatabasePage: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {permissions} = user || {};
		const {internal_database} = websiteSettings || {};

		return {
			isVisible:
				!!internal_database &&
				hasPermissions({
					requiredPermissions: [USER_PERMISSIONS.DROPDOWN_LIST],
					userPermissions: permissions || []
				})
		};
	},
	canViewMultiEmployerSettingsPage: ({
		user
	}: {
		user: IUserFullData;
	}): IKbProtectedItem => {
		return {
			isVisible: isSiteManager({user}) && isSiteMangerSystem({user})
		};
	}
};
