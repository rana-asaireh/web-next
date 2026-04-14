import DefaultAddLookupsItemFormModal from '../components/lookups/default-lookups-add-item-form-modal/default-lookups-add-item-form-modal';
import DefaultEditLookupsItemFormModal from '../components/lookups/default-lookups-edit-item-form-modal/default-lookups-edit-item-form-modal';
import LookupsSubmitFormWithMap from '../components/lookups/lookups-submit-form/lookups-submit-form-with-map';
import {
	getDefaultLookupSchemaBaseForm,
	getExperienceLevelSchema,
	getAgeGroupSchema,
	getJobPostSectorsSchema,
	getBenefitsSchema,
	getHospitalsSchema,
	getLocationsSchema,
	getJobPostCompanySchema,
	getRejectionReasonsSchema,
	getJobCancellationReasonsSchema,
	getCountriesSchema
} from '../utils/lookups-schema';
import DefaultLookupsListWrapper from '../components/lookups/default-lookups-list-wrapper/default-lookups-list-wrapper';
import EducationalLevelsListWrapper from '../components/lookups/educational-levels-list-wrapper/educational-levels-list-wrapper';
import ExperienceLevelsListWrapper from '../components/lookups/experience-levels-list-wrapper/experience-levels-list-wrapper';
import SkillsLookupsListWrapper from '../components/lookups/skills-lookups-list-wrapper/skills-lookups-list-wrapper';
import CertificationsLookupsListWrapper from '../components/lookups/certifications-lookups-list-wrapper/certifications-lookups-list-wrapper';
import DefaultLookupsSubmitForm from '../components/lookups/lookups-submit-form/default-lookups-submit-form';
import {COMMON_LOOKUPS_FIELDS} from './lookups.routes.contstants';
import {ILookupItemSchemaProps} from '../models/lookups.interface';

export const SHOW_ON_MAP_KEY = 'show_on_map';

// Base reusable UI config (no schema here)
const SHARED_LOOKUPS_COMPONENTS = {
	AddLookupFormComponent: DefaultAddLookupsItemFormModal,
	EditLookupFormComponent: DefaultEditLookupsItemFormModal,
	SubmitLookupFormComponent: DefaultLookupsSubmitForm,
	LookupListComponentWrapper: DefaultLookupsListWrapper
};

// -------------------------------
// SHARED (both Job Post & Job Seeker)
// -------------------------------
const SHARED_LOOKUPS = {
	[COMMON_LOOKUPS_FIELDS.SECTORS]: {
		name: COMMON_LOOKUPS_FIELDS.SECTORS,
		translationKey: 'sectors',
		permissionsKey: 'sectors',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getDefaultLookupSchemaBaseForm
	},
	[COMMON_LOOKUPS_FIELDS.FUNCTIONAL_AREAS]: {
		name: COMMON_LOOKUPS_FIELDS.FUNCTIONAL_AREAS,
		translationKey: 'functional_areas',
		permissionsKey: 'functional_areas',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getDefaultLookupSchemaBaseForm
	},
	[COMMON_LOOKUPS_FIELDS.COUNTRIES_AND_CITIES]: {
		name: COMMON_LOOKUPS_FIELDS.COUNTRIES_AND_CITIES,
		translationKey: 'country',
		permissionsKey: 'countries',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getCountriesSchema
	},
	cities: {
		name: 'cities',
		translationKey: 'country',
		permissionsKey: 'countries',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getDefaultLookupSchemaBaseForm
	},
	[COMMON_LOOKUPS_FIELDS.EDUCATION_LEVELS]: {
		name: COMMON_LOOKUPS_FIELDS.EDUCATION_LEVELS,
		translationKey: 'educational_levels',
		permissionsKey: 'educational_levels',
		listOrder: 'order:asc',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getDefaultLookupSchemaBaseForm,
		LookupListComponentWrapper: EducationalLevelsListWrapper
	},
	[COMMON_LOOKUPS_FIELDS.EXPERIENCE_LEVEL]: {
		name: COMMON_LOOKUPS_FIELDS.EXPERIENCE_LEVEL,
		translationKey: 'experience_level',
		permissionsKey: 'experience_levels',
		listOrder: 'order:asc',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getExperienceLevelSchema,
		LookupListComponentWrapper: ExperienceLevelsListWrapper
	},
	[COMMON_LOOKUPS_FIELDS.GENDERS]: {
		name: COMMON_LOOKUPS_FIELDS.GENDERS,
		translationKey: 'genders',
		permissionsKey: 'gender',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: (props: ILookupItemSchemaProps) =>
			getDefaultLookupSchemaBaseForm({
				...props,
				hint: 'alpha_num_space_hint'
			})
	},
	[COMMON_LOOKUPS_FIELDS.MARITAL_STATUS]: {
		name: COMMON_LOOKUPS_FIELDS.MARITAL_STATUS,
		translationKey: 'marital_status',
		permissionsKey: 'marital',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getDefaultLookupSchemaBaseForm
	},
	[COMMON_LOOKUPS_FIELDS.VISA_STATUS]: {
		name: COMMON_LOOKUPS_FIELDS.VISA_STATUS,
		translationKey: 'visa_status',
		permissionsKey: 'visa_statuses',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getDefaultLookupSchemaBaseForm
	},
	[COMMON_LOOKUPS_FIELDS.SKILLS]: {
		name: COMMON_LOOKUPS_FIELDS.SKILLS,
		translationKey: 'skills',
		permissionsKey: 'skills',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: (props: ILookupItemSchemaProps) =>
			getDefaultLookupSchemaBaseForm({...props, hint: 'alpha_num_hint'}),
		LookupListComponentWrapper: SkillsLookupsListWrapper
	},
	[COMMON_LOOKUPS_FIELDS.LANGUAGES]: {
		name: COMMON_LOOKUPS_FIELDS.LANGUAGES,
		translationKey: 'languages',
		permissionsKey: 'languages',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getDefaultLookupSchemaBaseForm
	},
	[COMMON_LOOKUPS_FIELDS.NOTICE_PERIODS]: {
		name: COMMON_LOOKUPS_FIELDS.NOTICE_PERIODS,
		translationKey: 'notice_periods',
		permissionsKey: 'notice_periods',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getDefaultLookupSchemaBaseForm
	}
} as const;

// -------------------------------
// JOB-POST SPECIAL
// -------------------------------
const JOB_POST_SPECIAL = {
	companies: {
		name: 'companies',
		translationKey: 'company',
		permissionsKey: 'company',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getJobPostCompanySchema
	},
	[COMMON_LOOKUPS_FIELDS.GENDERS]: {
		name: COMMON_LOOKUPS_FIELDS.GENDERS,
		translationKey: 'genders',
		permissionsKey: 'gender',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getDefaultLookupSchemaBaseForm
	},
	[COMMON_LOOKUPS_FIELDS.SECTORS]: {
		name: COMMON_LOOKUPS_FIELDS.SECTORS,
		translationKey: 'sectors',
		permissionsKey: 'sectors',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getJobPostSectorsSchema
	},
	departments: {
		name: 'departments',
		translationKey: 'departments',
		permissionsKey: 'departments',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getDefaultLookupSchemaBaseForm
	},
	benefits: {
		name: 'benefits',
		translationKey: 'benefits',
		permissionsKey: 'benefits',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getBenefitsSchema
	},
	certifications: {
		name: 'certifications',
		translationKey: 'certifications',
		permissionsKey: 'certifications',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: (props: ILookupItemSchemaProps) =>
			getDefaultLookupSchemaBaseForm({...props, hint: 'alpha_num_hint'}),
		LookupListComponentWrapper: CertificationsLookupsListWrapper
	},
	'age-groups': {
		name: 'age-groups',
		translationKey: 'age_groups',
		permissionsKey: 'age_groups',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getAgeGroupSchema
	},
	hospitals: {
		name: 'hospitals',
		translationKey: 'hospitals',
		permissionsKey: 'hospitals',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getHospitalsSchema,
		SubmitLookupFormComponent: LookupsSubmitFormWithMap
	},
	'contract-types': {
		name: 'contract-types',
		translationKey: 'contract_types',
		permissionsKey: 'contract_type',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getDefaultLookupSchemaBaseForm
	},
	'contract-periods': {
		name: 'contract-periods',
		translationKey: 'contract_periods',
		permissionsKey: 'contract_period',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getDefaultLookupSchemaBaseForm
	},
	'job-types': {
		name: 'job-types',
		translationKey: 'job_types',
		permissionsKey: 'job_types',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getDefaultLookupSchemaBaseForm
	},
	[COMMON_LOOKUPS_FIELDS.REJECTION_REASONS]: {
		name: COMMON_LOOKUPS_FIELDS.REJECTION_REASONS,
		translationKey: 'rejection_reasons',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getRejectionReasonsSchema
	},
	[COMMON_LOOKUPS_FIELDS.CANCELLATION_REASONS]: {
		name: COMMON_LOOKUPS_FIELDS.CANCELLATION_REASONS,
		translationKey: 'cancellation_reasons',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getJobCancellationReasonsSchema
	},
	[COMMON_LOOKUPS_FIELDS.LANGUAGES]: {
		name: COMMON_LOOKUPS_FIELDS.LANGUAGES,
		translationKey: 'languages',
		permissionsKey: 'languages',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: (props: ILookupItemSchemaProps) =>
			getDefaultLookupSchemaBaseForm({...props, hint: 'alpha_num_hint'})
	},
	[COMMON_LOOKUPS_FIELDS.NOTICE_PERIODS]: {
		name: COMMON_LOOKUPS_FIELDS.NOTICE_PERIODS,
		translationKey: 'notice_periods',
		permissionsKey: 'notice_periods',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: (props: ILookupItemSchemaProps) =>
			getDefaultLookupSchemaBaseForm({...props, hint: 'alpha_num_hint'})
	}
} as const;

// -------------------------------
// JOB-SEEKER SPECIAL
// -------------------------------
const JOB_SEEKER_SPECIAL = {
	[COMMON_LOOKUPS_FIELDS.EXPERIENCE_LEVEL]: {
		name: COMMON_LOOKUPS_FIELDS.EXPERIENCE_LEVEL,
		translationKey: 'experience_level',
		listOrder: 'order:asc',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: (props: ILookupItemSchemaProps) =>
			getExperienceLevelSchema({
				...props,
				hint: 'alpha_num_space_hint'
			}),
		LookupListComponentWrapper: ExperienceLevelsListWrapper
	},
	[COMMON_LOOKUPS_FIELDS.REFERRAL_RELATIONSHIP]: {
		name: COMMON_LOOKUPS_FIELDS.REFERRAL_RELATIONSHIP,
		translationKey: 'referral_relationship',
		permissionsKey: 'referral_relationship',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getDefaultLookupSchemaBaseForm
	},
	[COMMON_LOOKUPS_FIELDS.LANGUAGES]: {
		name: COMMON_LOOKUPS_FIELDS.LANGUAGES,
		translationKey: 'languages',
		permissionsKey: 'languages',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getDefaultLookupSchemaBaseForm
	},
	universities: {
		name: 'universities',
		translationKey: 'universities',
		permissionsKey: 'universities',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: (props: ILookupItemSchemaProps) =>
			getDefaultLookupSchemaBaseForm({
				...props,
				hint: 'alpha_num_space_hint'
			})
	},
	'study-majors': {
		name: 'study-majors',
		translationKey: 'study_majors',
		permissionsKey: 'study_majors',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: (props: ILookupItemSchemaProps) =>
			getDefaultLookupSchemaBaseForm({
				...props,
				hint: 'alpha_num_space_hint'
			})
	},
	[COMMON_LOOKUPS_FIELDS.GENDERS]: {
		name: COMMON_LOOKUPS_FIELDS.GENDERS,
		translationKey: 'genders',
		permissionsKey: 'gender',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: (props: ILookupItemSchemaProps) =>
			getDefaultLookupSchemaBaseForm({
				...props,
				hint: 'alpha_num_space_hint'
			})
	},
	[COMMON_LOOKUPS_FIELDS.MARITAL_STATUS]: {
		name: COMMON_LOOKUPS_FIELDS.MARITAL_STATUS,
		translationKey: 'marital_status',
		permissionsKey: 'marital',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: (props: ILookupItemSchemaProps) =>
			getDefaultLookupSchemaBaseForm({
				...props,
				hint: 'alpha_num_space_hint'
			})
	},
	[COMMON_LOOKUPS_FIELDS.VISA_STATUS]: {
		name: COMMON_LOOKUPS_FIELDS.VISA_STATUS,
		translationKey: 'visa_status',
		permissionsKey: 'visa_statuses',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: (props: ILookupItemSchemaProps) =>
			getDefaultLookupSchemaBaseForm({
				...props,
				hint: 'alpha_num_space_hint'
			})
	},
	'hiring-sources': {
		name: 'hiring-sources',
		translationKey: 'hiring_sources',
		permissionsKey: 'hiring_sources',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: (props: ILookupItemSchemaProps) =>
			getDefaultLookupSchemaBaseForm({...props, hint: 'alpha_num_hint'})
	},
	'hiring-types': {
		name: 'hiring-types',
		translationKey: 'hiring_types',
		permissionsKey: 'hiring_types',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: (props: ILookupItemSchemaProps) =>
			getDefaultLookupSchemaBaseForm({...props, hint: 'alpha_num_hint'})
	},
	locations: {
		name: 'locations',
		translationKey: 'locations',
		permissionsKey: 'locations',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getLocationsSchema,
		SubmitLookupFormComponent: LookupsSubmitFormWithMap
	},
	'expected-salary-percentage-ranges': {
		name: 'expected-salary-percentage-ranges',
		translationKey: 'expected_salary_percentage_ranges',
		permissionsKey: 'expected_monthly_salary_percentage_ranges',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getAgeGroupSchema
	}
};

// -------------------------------
// MULTI-EMPLOYER SPECIAL
// -------------------------------
const MULTI_EMPLOYER_SPECIAL = {
	'company-sizes': {
		name: 'company-sizes',
		translationKey: 'company_sizes',
		permissionsKey: 'company_size',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getDefaultLookupSchemaBaseForm
	},
	'company-classifications': {
		name: 'company-classifications',
		translationKey: 'company_classifications',
		permissionsKey: 'company_classification',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getDefaultLookupSchemaBaseForm
	},
	'company-types': {
		name: 'company-types',
		translationKey: 'company_types',
		permissionsKey: 'company_type',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getDefaultLookupSchemaBaseForm
	}
} as const;

// -------------------------------
// EXPORT FINAL CONFIG
// -------------------------------
export const LOOKUPS_VALUES_CONFIG = {
	job_post: {
		...SHARED_LOOKUPS,
		...JOB_POST_SPECIAL
	},
	job_seeker: {
		...SHARED_LOOKUPS,
		...JOB_SEEKER_SPECIAL
	},
	employer: {
		...MULTI_EMPLOYER_SPECIAL
	}
};

export const EN_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
export const AR_ALPHABET = 'ابتثجحخدذرزسشصضطظعغفقكلمنهوي'.split('');

export const UNIVERSITIES_LOOKUP_KEY = 'universities';
export const COUNTRIES_LOOKUP_KEY = 'countries';
export const CITIES_LOOKUP_KEY = 'cities';
export enum LOOKUPS {
	SECTORS = 'sectors',
	FUNCTIONAL_AREAS = 'functionalAreas',
	COUNTRIES = 'countries',
	CITIES = 'cities',
	UNIVERSITIES = 'universities',
	EDUCATION_LEVELS = 'educationLevels',
	STUDY_MAJORS = 'studyMajors',
	EXPERIENCE_LEVELS = 'experienceLevels',
	GENDERS = 'genders',
	MARITAL_STATUSES = 'maritalStatuses',
	VISA_STATUSES = 'visaStatuses',
	SKILLS = 'skills',
	HIRING_TYPES = 'hiringTypes',
	LOCATIONS = 'locations',
	HIRING_SOURCES = 'hiringSources',
	LANGUAGES = 'languages',
	DEPARTMENTS = 'departments',
	NOTICE_PERIODS = 'noticePeriods',
	EXPECTED_MONTHLY_SALARY_PERCENTAGE_RANGES = 'expectedMonthlySalaryPercentageRanges',
	CURRENCIES = 'currencies',
	REFERRAL_RELATIONSHIP = 'referralRelationship',
	NATIONALITIES = 'nationalities',
	JOB_TYPES = 'jobTypes'
}

export const LOOKUPS_KEY_TO_API_MAP = {
	[LOOKUPS.SECTORS]: 'sectors',
	[LOOKUPS.FUNCTIONAL_AREAS]: 'functional-areas',
	[LOOKUPS.COUNTRIES]: 'countries',
	[LOOKUPS.CITIES]: 'cities',
	[LOOKUPS.UNIVERSITIES]: 'universities',
	[LOOKUPS.EDUCATION_LEVELS]: 'educational-levels',
	[LOOKUPS.STUDY_MAJORS]: 'study-majors',
	[LOOKUPS.EXPERIENCE_LEVELS]: 'experience-levels',
	[LOOKUPS.GENDERS]: 'genders',
	[LOOKUPS.MARITAL_STATUSES]: 'marital-statuses',
	[LOOKUPS.VISA_STATUSES]: 'visa-statuses',
	[LOOKUPS.SKILLS]: 'skills',
	[LOOKUPS.HIRING_TYPES]: 'hiring-types',
	[LOOKUPS.LOCATIONS]: 'locations',
	[LOOKUPS.HIRING_SOURCES]: 'hiring-sources',
	[LOOKUPS.LANGUAGES]: 'languages',
	[LOOKUPS.DEPARTMENTS]: 'departments',
	[LOOKUPS.NOTICE_PERIODS]: 'notice-periods',
	[LOOKUPS.EXPECTED_MONTHLY_SALARY_PERCENTAGE_RANGES]: 'expected-salary-percentage-ranges',
	[LOOKUPS.CURRENCIES]: 'currencies',
	[LOOKUPS.NATIONALITIES]: 'countries',
	[LOOKUPS.JOB_TYPES]: 'job-types'
} as const;
