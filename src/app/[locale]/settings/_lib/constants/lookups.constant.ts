import {KbListSecondaryCard} from '@bloovo/web-core/ui';
import AddLookupsItemForm from '../components/lookups/lookups-add-item-form/lookups-add-item-form';
import EditLookupsItemForm from '../components/lookups/lookups-edit-item-form/lookups-edit-item-form';
import LookupsSubmitForm from '../components/lookups/lookups-submit-form/lookups-submit-form';
import {
	getLookupSchemaForm,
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

const PERMISSIONS = {
	add: [],
	edit: [],
	deleteRestore: []
}; //TODO:: permissions | implement later the correct permissions

// Shared config for all lookups
const SHARED_LOOKUP_CONFIG = {
	AddFormComponent: AddLookupsItemForm,
	EditFormComponent: EditLookupsItemForm,
	SubmitForm: LookupsSubmitForm,
	ListComponent: KbListSecondaryCard,
	formInputsSchema: getLookupSchemaForm,
	requiredPermissions: PERMISSIONS,
	isDragList: false
};

// All lookups that don’t need customization
const SHARED_LOOKUPS_ITEMS = {
	sectors: {name: 'sectors', ...SHARED_LOOKUP_CONFIG},
	benefits: {name: 'benefits', ...SHARED_LOOKUP_CONFIG},
	certificates: {name: 'certificates', ...SHARED_LOOKUP_CONFIG},
	hospitals: {name: 'hospitals', ...SHARED_LOOKUP_CONFIG},
	departments: {name: 'departments', ...SHARED_LOOKUP_CONFIG},
	universities: {name: 'universities', ...SHARED_LOOKUP_CONFIG},
	genders: {name: 'genders', ...SHARED_LOOKUP_CONFIG},
	skills: {name: 'skills', ...SHARED_LOOKUP_CONFIG},
	languages: {name: 'languages', ...SHARED_LOOKUP_CONFIG},
	locations: {name: 'locations', ...SHARED_LOOKUP_CONFIG},
	'age-groups': {name: 'age-groups', ...SHARED_LOOKUP_CONFIG},
	'job-types': {name: 'job-types', ...SHARED_LOOKUP_CONFIG},
	'rejection-reasons': {name: 'rejection-reasons', ...SHARED_LOOKUP_CONFIG},
	'contract-types': {name: 'contract-types', ...SHARED_LOOKUP_CONFIG},
	'study-majors': {name: 'study-majors', ...SHARED_LOOKUP_CONFIG},
	'educational-levels': {
		name: 'educational-levels',
		...SHARED_LOOKUP_CONFIG,
		isDragList: true
	},
	'experience-level': {
		name: 'experience-level',
		...SHARED_LOOKUP_CONFIG,
		isDragList: true
	},
	'marital-status': {name: 'marital-status', ...SHARED_LOOKUP_CONFIG},
	'visa-status': {name: 'visa-status', ...SHARED_LOOKUP_CONFIG},
	'hiring-sources': {name: 'hiring-sources', ...SHARED_LOOKUP_CONFIG},
	'hiring-types': {name: 'hiring-types', ...SHARED_LOOKUP_CONFIG},
	'expected-monthly-salary-percentage-ranges': {
		name: 'expected-monthly-salary-percentage-ranges',
		...SHARED_LOOKUP_CONFIG
	}
};

// Final config with overrides for special cases
export const LOOKUPS_VALUES_CONFIG = {
	job_post: {
		...SHARED_LOOKUPS_ITEMS,
		sectors: {
			...SHARED_LOOKUPS_ITEMS.sectors,
			formInputsSchema: getSectorsSchema
		},
		benefits: {
			...SHARED_LOOKUPS_ITEMS.benefits,
			formInputsSchema: getBenefitsSchema
		},
		certificates: {
			...SHARED_LOOKUPS_ITEMS.certificates,
			formInputsSchema: getCertificatesSchema
		},
		'age-groups': {
			...SHARED_LOOKUPS_ITEMS['age-groups'],
			formInputsSchema: getAgeGroupSchema
		},
		hospitals: {
			...SHARED_LOOKUPS_ITEMS.hospitals,
			formInputsSchema: getHospitalsSchema,
			SubmitForm: LookupsSubmitFormWithMap
		}
	},

	job_seeker: {
		...SHARED_LOOKUPS_ITEMS,
		'study-majors': {
			...SHARED_LOOKUPS_ITEMS['study-majors'],
			formInputsSchema: getStudyMajorsSchema
		},
		'experience-level': {
			...SHARED_LOOKUPS_ITEMS['experience-level'],
			formInputsSchema: getExperienceLevelSchema
		},
		genders: {
			...SHARED_LOOKUPS_ITEMS.genders,
			formInputsSchema: getWithNoteSchema
		},
		'marital-status': {
			...SHARED_LOOKUPS_ITEMS['marital-status'],
			formInputsSchema: getWithNoteSchema
		},
		'visa-status': {
			...SHARED_LOOKUPS_ITEMS['visa-status'],
			formInputsSchema: getWithNoteSchema
		},
		skills: {
			...SHARED_LOOKUPS_ITEMS.skills,
			formInputsSchema: getSkillsSchema
		},
		languages: {
			...SHARED_LOOKUPS_ITEMS.languages,
			formInputsSchema: getWithNoteSchema
		},
		locations: {
			...SHARED_LOOKUPS_ITEMS.locations,
			formInputsSchema: getLocationsSchema,
			SubmitForm: LookupsSubmitFormWithMap
		},
		'hiring-sources': {
			...SHARED_LOOKUPS_ITEMS['hiring-sources'],
			formInputsSchema: getWithNoteSchema
		},
		'hiring-types': {
			...SHARED_LOOKUPS_ITEMS['hiring-types'],
			formInputsSchema: getWithNoteSchema
		},
		'expected-monthly-salary-percentage-ranges': {
			...SHARED_LOOKUPS_ITEMS[
				'expected-monthly-salary-percentage-ranges'
			],
			formInputsSchema: getAgeGroupSchema
		}
	}
};

export const SHOW_ON_MAP_KEY = 'show_on_map';
