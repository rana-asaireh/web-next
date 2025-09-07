import {KbListSecondaryCard} from '@bloovo/web-core/ui';
import AddLookupsItemForm from '../components/lookups/lookups-add-item-form/lookups-add-item-form';
import EditLookupsItemForm from '../components/lookups/lookups-edit-item-form/lookups-edit-item-form';
import LookupsSubmitForm from '../components/lookups/lookups-submit-form/lookups-submit-form';
import {
	getLookupSchemaBaseForm,
	getExperienceLevelSchema,
	getAgeGroupSchema,
	getSkillsSchema,
	getStudyMajorsSchema,
	getSectorsSchema,
	getBenefitsSchema,
	getCertificatesSchema,
	getWithNoteSchema,
	getHospitalsSchema,
	getLocationsSchema
} from '../utils/lookups-schema';
import LookupsSubmitFormWithMap from '../components/lookups/lookups-submit-form/lookups-submit-form-with-map';

const PERMISSIONS = {add: [], edit: [], deleteRestore: []}; //TODO:: permissions | implement later the correct permissions

// Reusable base config for any lookup entry
const SHARED_LOOKUP_CONFIG = {
	AddFormComponent: AddLookupsItemForm,
	EditFormComponent: EditLookupsItemForm,
	SubmitFormComponent: LookupsSubmitForm,
	ListComponent: KbListSecondaryCard,
	formInputsSchema: getLookupSchemaBaseForm,
	requiredPermissions: PERMISSIONS,
	isDragList: false
};

// SHARED (appear in BOTH Job Post & Job Seeker)
const SHARED_LOOKUPS = {
	sectors: {
		name: 'sectors',
		...SHARED_LOOKUP_CONFIG,
		formInputsSchema: getSectorsSchema
	},
	'functional-area': {name: 'functional-area', ...SHARED_LOOKUP_CONFIG},
	'countries-cities': {name: 'countries-cities', ...SHARED_LOOKUP_CONFIG},
	'educational-levels': {
		name: 'education-levels',
		...SHARED_LOOKUP_CONFIG,
		isDragList: true
	},
	'experience-level': {
		name: 'experience-level',
		...SHARED_LOOKUP_CONFIG,
		isDragList: true,
		formInputsSchema: getExperienceLevelSchema
	},
	genders: {
		name: 'genders',
		...SHARED_LOOKUP_CONFIG,
		formInputsSchema: getWithNoteSchema
	},
	'marital-status': {
		name: 'marital-status',
		...SHARED_LOOKUP_CONFIG,
		formInputsSchema: getWithNoteSchema
	},
	'visa-status': {
		name: 'visa-status',
		...SHARED_LOOKUP_CONFIG,
		formInputsSchema: getWithNoteSchema
	},
	skills: {
		name: 'skills',
		...SHARED_LOOKUP_CONFIG,
		formInputsSchema: getSkillsSchema
	},
	languages: {
		name: 'languages',
		...SHARED_LOOKUP_CONFIG,
		formInputsSchema: getWithNoteSchema
	},
	'notice-periods': {name: 'notice-periods', ...SHARED_LOOKUP_CONFIG}
};

// JOB-POST SPECIAL ONLY (visible in Job Post sidebar)
const JOB_POST_SPECIAL = {
	departments: {name: 'departments', ...SHARED_LOOKUP_CONFIG},
	benefits: {
		name: 'benefits',
		...SHARED_LOOKUP_CONFIG,
		formInputsSchema: getBenefitsSchema
	},
	certificates: {
		name: 'certificates',
		...SHARED_LOOKUP_CONFIG,
		formInputsSchema: getCertificatesSchema
	},
	'age-groups': {
		name: 'age-groups',
		...SHARED_LOOKUP_CONFIG,
		formInputsSchema: getAgeGroupSchema
	},
	'rejection-reasons': {name: 'rejection-reasons', ...SHARED_LOOKUP_CONFIG},
	hospitals: {
		name: 'hospitals',
		...SHARED_LOOKUP_CONFIG,
		formInputsSchema: getHospitalsSchema,
		SubmitFormComponent: LookupsSubmitFormWithMap
	},
	'contract-types': {name: 'contract-types', ...SHARED_LOOKUP_CONFIG},
	'contract-periods': {name: 'contract-periods', ...SHARED_LOOKUP_CONFIG},
	'job-types': {name: 'job-types', ...SHARED_LOOKUP_CONFIG}
};

// JOB-SEEKER SPECIAL ONLY (visible in Job Seeker sidebar)
const JOB_SEEKER_SPECIAL = {
	universities: {name: 'universities', ...SHARED_LOOKUP_CONFIG},
	'study-majors': {
		name: 'study-majors',
		...SHARED_LOOKUP_CONFIG,
		formInputsSchema: getStudyMajorsSchema
	},
	'hiring-sources': {
		name: 'hiring-sources',
		...SHARED_LOOKUP_CONFIG,
		formInputsSchema: getWithNoteSchema
	},
	'hiring-types': {
		name: 'hiring-types',
		...SHARED_LOOKUP_CONFIG,
		formInputsSchema: getWithNoteSchema
	},
	locations: {
		name: 'locations',
		...SHARED_LOOKUP_CONFIG,
		formInputsSchema: getLocationsSchema,
		SubmitFormComponent: LookupsSubmitFormWithMap
	},
	'expected-monthly-salary-percentage-ranges': {
		name: 'expected-monthly-salary-percentage-ranges',
		...SHARED_LOOKUP_CONFIG,
		formInputsSchema: getAgeGroupSchema
	}
};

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

export const SHOW_ON_MAP_KEY = 'show_on_map';
