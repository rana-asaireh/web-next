import AddLookupsItemForm from '../components/lookups/lookups-add-item-form/lookups-add-item-form';
import EditLookupsItemForm from '../components/lookups/lookups-edit-item-form/lookups-edit-item-form';
import LookupsSubmitFormWithMap from '../components/lookups/lookups-submit-form/lookups-submit-form-with-map';
import {
	getLookupSchemaBaseForm,
	getExperienceLevelSchema,
	getAgeGroupSchema,
	getSkillsSchema,
	getStudyMajorsSchema,
	getBenefitsSchema,
	getCertificatesSchema,
	getHospitalsSchema,
	getLocationsSchema,
	getJobPostSectorsSchema,
	getLanguagesSchema,
	getNoticePeriodsSchema,
	getFunctionalAreasSchema,
	getGendersSchema,
	getMaritalStatusesSchema,
	getVisaStatusesSchema,
	getHiringSourcesSchema,
	getHiringTypesSchema
} from '../utils/lookups-schema';
import DefaultLookupsListWrapper from '../components/lookups/default-lookups-list-wrapper/default-lookups-list-wrapper';
import EducationalLevelsListWrapper from '../components/lookups/educational-levels-list-wrapper/educational-levels-list-wrapper';
import ExperienceLevelsListWrapper from '../components/lookups/experience-levels-list-wrapper/experience-levels-list-wrapper';
import SkillsLookupsListWrapper from '../components/lookups/skills-lookups-list-wrapper/skills-lookups-list-wrapper';
import CertificationsLookupsListWrapper from '../components/lookups/certifications-lookups-list-wrapper/certifications-lookups-list-wrapper';
import DefaultLookupsSubmitForm from '../components/lookups/lookups-submit-form/default-lookups-submit-form';

export const PERMISSIONS = {add: [], edit: [], deleteRestore: []}; // TODO: implement

export const SHOW_ON_MAP_KEY = 'show_on_map';

// Base reusable UI config (no schema here)
const SHARED_LOOKUPS_COMPONENTS = {
	AddLookupFormComponent: AddLookupsItemForm,
	EditLookupFormComponent: EditLookupsItemForm,
	SubmitLookupFormComponent: DefaultLookupsSubmitForm,
	LookupListComponentWrapper: DefaultLookupsListWrapper
};

// -------------------------------
// SHARED (both Job Post & Job Seeker)
// -------------------------------
const SHARED_LOOKUPS = {
	sectors: {
		name: 'sectors',
		translationKey: 'sectors',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getLookupSchemaBaseForm
	},
	countries: {
		name: 'countries',
		translationKey: 'country',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getLookupSchemaBaseForm
	},
	'educational-levels': {
		name: 'educational-levels',
		translationKey: 'educational_levels',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getLookupSchemaBaseForm,
		LookupListComponentWrapper: EducationalLevelsListWrapper
	},
	'experience-levels': {
		name: 'experience-levels',
		translationKey: 'experience_level',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getExperienceLevelSchema,
		LookupListComponentWrapper: ExperienceLevelsListWrapper
	},
	genders: {
		name: 'genders',
		translationKey: 'genders',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getGendersSchema
	},
	'marital-statuses': {
		name: 'marital-statuses',
		translationKey: 'marital_status',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getMaritalStatusesSchema
	},
	'visa-statuses': {
		name: 'visa-statuses',
		translationKey: 'visa_status',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getVisaStatusesSchema
	},
	skills: {
		name: 'skills',
		translationKey: 'skills',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getSkillsSchema,
		LookupListComponentWrapper: SkillsLookupsListWrapper
	},
	languages: {
		name: 'languages',
		translationKey: 'languages',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getLanguagesSchema
	},
	'notice-periods': {
		name: 'notice-periods',
		translationKey: 'notice_periods',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getNoticePeriodsSchema
	}
} as const;

// -------------------------------
// JOB-POST SPECIAL
// -------------------------------
const JOB_POST_SPECIAL = {
	sectors: {
		name: 'sectors',
		translationKey: 'sectors',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getJobPostSectorsSchema
	},
	departments: {
		name: 'departments',
		translationKey: 'departments',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getLookupSchemaBaseForm
	},
	benefits: {
		name: 'benefits',
		translationKey: 'benefits',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getBenefitsSchema
	},
	certifications: {
		name: 'certifications',
		translationKey: 'certifications',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getCertificatesSchema,
		LookupListComponentWrapper: CertificationsLookupsListWrapper
	},
	'age-groups': {
		name: 'age-groups',
		translationKey: 'age_groups',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getAgeGroupSchema
	},
	hospitals: {
		name: 'hospitals',
		translationKey: 'hospitals',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getHospitalsSchema,
		SubmitLookupFormComponent: LookupsSubmitFormWithMap
	},
	'contract-types': {
		name: 'contract-types',
		translationKey: 'contract_types',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getLookupSchemaBaseForm
	},
	'contract-periods': {
		name: 'contract-periods',
		translationKey: 'contract_periods',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getLookupSchemaBaseForm
	},
	'job-types': {
		name: 'job-types',
		translationKey: 'job_types',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getLookupSchemaBaseForm
	},
	languages: {
		name: 'languages',
		translationKey: 'languages',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getLanguagesSchema
	},
	'notice-periods': {
		name: 'notice-periods',
		translationKey: 'notice_periods',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getNoticePeriodsSchema
	}
} as const;

// -------------------------------
// JOB-SEEKER SPECIAL
// -------------------------------
const JOB_SEEKER_SPECIAL = {
	universities: {
		name: 'universities',
		translationKey: 'universities',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getLookupSchemaBaseForm
	},
	'study-majors': {
		name: 'study-majors',
		translationKey: 'study_majors',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getStudyMajorsSchema
	},
	'functional-areas': {
		name: 'functional-areas',
		translationKey: 'functional_areas',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getFunctionalAreasSchema
	},
	genders: {
		name: 'genders',
		translationKey: 'genders',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getGendersSchema
	},
	'marital-statuses': {
		name: 'marital-statuses',
		translationKey: 'marital_status',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getMaritalStatusesSchema
	},
	'visa-statuses': {
		name: 'visa-statuses',
		translationKey: 'visa_status',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getVisaStatusesSchema
	},
	languages: {
		name: 'languages',
		translationKey: 'languages',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getLanguagesSchema
	},
	'hiring-sources': {
		name: 'hiring-sources',
		translationKey: 'hiring_sources',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getHiringSourcesSchema
	},
	'hiring-types': {
		name: 'hiring-types',
		translationKey: 'hiring_types',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getHiringTypesSchema
	},
	locations: {
		name: 'locations',
		translationKey: 'locations',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getLocationsSchema,
		SubmitLookupFormComponent: LookupsSubmitFormWithMap
	},
	'expected-salary-percentage-ranges': {
		name: 'expected-salary-percentage-ranges',
		translationKey: 'expected_salary_percentage_ranges',
		...SHARED_LOOKUPS_COMPONENTS,
		formInputsSchema: getAgeGroupSchema
	}
};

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
	}
};
