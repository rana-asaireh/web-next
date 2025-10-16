import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {
	hasPermissions,
	hasSuperAdminPermission
} from '@users/_lib/utils/user-permissions';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {
	isEmployerSystem,
	isSiteManager,
	isSiteMangerSystem
} from '@users/_lib/utils/user-type';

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
					requiredPermissions: [
						USER_PERMISSIONS.DROPDOWN_VALUES_LIST
					],
					userPermissions: permissions
				}) &&
				(!websiteSettings?.multi_employer_enabled ||
					!isEmployerSystem({user}))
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

	canViewMultiEmployerSettingsPage: ({
		user
	}: {
		user: IUserFullData;
	}): IKbProtectedItem => ({
		isVisible: isSiteManager({user}) && isSiteMangerSystem({user})
	})
};

/* ------------------------------------------------------------------
 *     GENERIC CRUD BUILDER (reusable)
 * ------------------------------------------------------------------ */
const buildLookupPermissionMethods = ({lookupKey}: {lookupKey: string}) => ({
	canViewLookupItem: ({
		userPermissions
	}: {
		userPermissions: string[] | null;
	}): IKbProtectedItem => {
		return {
			isVisible: hasSuperAdminPermission({userPermissions})
		};
	},
	canAddLookupItem: (): IKbProtectedItem => {
		const requiredPermissions = [
			(USER_PERMISSIONS as Record<string, string>)[
				`${lookupKey}_create`.toUpperCase()
			]
		];

		return {
			requiredPermissions
		};
	},
	canEditLookupItem: (): IKbProtectedItem => {
		const requiredPermissions = [
			(USER_PERMISSIONS as Record<string, string>)[
				`${lookupKey}_update`.toUpperCase()
			]
		];

		return {
			requiredPermissions
		};
	},
	canDeleteLookupItem: (): IKbProtectedItem => {
		const requiredPermissions = [
			(USER_PERMISSIONS as Record<string, string>)[
				`${lookupKey}_delete`.toUpperCase()
			]
		];

		return {
			requiredPermissions
		};
	}
});

/* ------------------------------------------------------------------
 * 	CRUD PERMISSIONS FOR ALL LOOKUPS (with override flexibility)
 * ------------------------------------------------------------------ */
export const SETTINGS_LOOKUPS_CRUD_PERMISSIONS = {
	// Normal lookups
	sectors: buildLookupPermissionMethods({lookupKey: 'sectors'}),
	'functional-areas': buildLookupPermissionMethods({
		lookupKey: 'functionalAreas'
	}),
	countries: buildLookupPermissionMethods({lookupKey: 'countries'}),
	cities: buildLookupPermissionMethods({lookupKey: 'cities'}),
	'educational-levels': buildLookupPermissionMethods({
		lookupKey: 'educationalLevels'
	}),
	'experience-levels': buildLookupPermissionMethods({
		lookupKey: 'experienceLevels'
	}),
	skills: buildLookupPermissionMethods({lookupKey: 'skills'}),
	languages: buildLookupPermissionMethods({lookupKey: 'languages'}),
	'visa-statuses': buildLookupPermissionMethods({lookupKey: 'visaStatuses'}),
	'marital-statuses': buildLookupPermissionMethods({
		lookupKey: 'maritalStatuses'
	}),
	genders: buildLookupPermissionMethods({lookupKey: 'gender'}),
	'age-groups': buildLookupPermissionMethods({lookupKey: 'ageGroups'}),
	benefits: buildLookupPermissionMethods({lookupKey: 'benefits'}),
	certifications: buildLookupPermissionMethods({lookupKey: 'certifications'}),
	hospitals: buildLookupPermissionMethods({lookupKey: 'hospitals'}),
	locations: buildLookupPermissionMethods({lookupKey: 'locations'}),
	'hiring-sources': buildLookupPermissionMethods({
		lookupKey: 'hiringSources'
	}),
	'hiring-types': buildLookupPermissionMethods({lookupKey: 'hiringTypes'}),
	universities: buildLookupPermissionMethods({lookupKey: 'universities'}),
	'study-majors': buildLookupPermissionMethods({lookupKey: 'studyMajors'}),
	departments: buildLookupPermissionMethods({lookupKey: 'departments'}),
	'job-types': buildLookupPermissionMethods({lookupKey: 'jobTypes'}),
	'contract-periods': buildLookupPermissionMethods({
		lookupKey: 'contractPeriod'
	}),
	'notice-periods': buildLookupPermissionMethods({
		lookupKey: 'noticePeriods'
	}),
	'expected-salary-percentage-ranges': {
		...buildLookupPermissionMethods({
			lookupKey: 'expectedMonthlySalaryPercentageRanges'
		}),
		canViewLookupItem: ({
			websiteSettings
		}: {
			websiteSettings?: IWebsiteSettings;
		}): IKbProtectedItem => {
			const {upload_cv_expected_salary_percentage_range_enabled} =
				websiteSettings || {};

			return {
				isVisible: !!upload_cv_expected_salary_percentage_range_enabled
			};
		}
	},
	'contract-types': {
		...buildLookupPermissionMethods({lookupKey: 'contractType'}),
		canViewLookupItem: ({
			websiteSettings
		}: {
			websiteSettings?: IWebsiteSettings;
		}): IKbProtectedItem => {
			const {enable_contract_type} = websiteSettings || {};

			return {
				isVisible: !!enable_contract_type
			};
		}
	}
};
