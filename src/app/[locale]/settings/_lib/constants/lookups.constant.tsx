import {KbListSecondaryCard} from '@bloovo/web-core/ui';
import AddLookupsItemForm from '../components/lookups/lookups-add-item-form/lookups-add-item-form';
import EditLookupsItemForm from '../components/lookups/lookups-edit-item-form/lookups-edit-item-form';
import LookupsSubmitForm from '../components/lookups/lookups-submit-form/lookups-submit-form';
import LookupsSubmitFormWithMap from '../components/lookups/lookups-submit-form/lookups-submit-form-with-map';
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
	getLocationsSchema,
	getLookupSchemaAlphaNum,
	getWithNoteSchemaAlphaNum,
	getWithNoteSchemaAlphaNumSpace
} from '../utils/lookups-schema';
import {IconArrowsMove} from '@tabler/icons-react';
import Notice from '../components/notice/notice';

const PERMISSIONS = {add: [], edit: [], deleteRestore: []}; //TODO:: permissions | implement later the correct permissions

export const SHOW_ON_MAP_KEY = 'show_on_map';

// Reusable base config for any lookup entry
const SHARED_LOOKUP_CONFIG = {
	AddFormComponent: AddLookupsItemForm,
	EditFormComponent: EditLookupsItemForm,
	SubmitFormComponent: LookupsSubmitForm,
	ListComponent: KbListSecondaryCard,
	formInputsSchema: getLookupSchemaForm,
	requiredPermissions: PERMISSIONS,
	isDragList: false as boolean,
	HintComponent: undefined as React.FC | undefined,
	withAlphabetFilter: false as boolean
};

// SHARED (appear in BOTH Job Post & Job Seeker)
const SHARED_LOOKUPS = {
	sectors: {
		name: 'sectors',
		...SHARED_LOOKUP_CONFIG,
		formInputsSchema: getSectorsSchema
	},

	'functional-area': {
		name: 'functional-area',
		...SHARED_LOOKUP_CONFIG
	},

	'countries-cities': {
		name: 'countries-cities',
		...SHARED_LOOKUP_CONFIG
	},

	// drag list + hint
	'educational-levels': {
		name: 'education-levels',
		...SHARED_LOOKUP_CONFIG,
		isDragList: true,
		HintComponent: () => (
			<Notice
				icon={
					<IconArrowsMove
						size={20}
						color="var(--mantine-primary-color-filled)"
					/>
				}
				message="lookup_levels_hint"
				translationNamespace="lookups"
			/>
		)
	},

	// drag list + hint + custom schema (names: alpha_num_space hint inside)
	'experience-levels': {
		name: 'experience-levels',
		...SHARED_LOOKUP_CONFIG,
		isDragList: true,
		formInputsSchema: getExperienceLevelSchema,
		HintComponent: () => (
			<Notice
				icon={
					<IconArrowsMove
						size={20}
						color="var(--mantine-primary-color-filled)"
					/>
				}
				message="lookup_levels_hint"
				translationNamespace="lookups"
			/>
		)
	},

	// names shown with alpha_num_space (via override in JOB_SEEKER below)
	genders: {
		name: 'genders',
		...SHARED_LOOKUP_CONFIG,
		formInputsSchema: getWithNoteSchema
	},
	'marital-statuses': {
		name: 'marital-statuses',
		...SHARED_LOOKUP_CONFIG,
		formInputsSchema: getWithNoteSchema
	},
	'visa-statuses': {
		name: 'visa-statuses',
		...SHARED_LOOKUP_CONFIG,
		formInputsSchema: getWithNoteSchema
	},

	// alphabet filter on skills (alpha_num hint embedded in getSkillsSchema)
	skills: {
		name: 'skills',
		...SHARED_LOOKUP_CONFIG,
		formInputsSchema: getSkillsSchema,
		withAlphabetFilter: true
	},

	// will be overridden per-context to alpha_num (job_seeker + job_post)
	languages: {
		name: 'languages',
		...SHARED_LOOKUP_CONFIG,
		formInputsSchema: getWithNoteSchema
	},

	// will be overridden in job_post to alpha_num
	'notice-periods': {
		name: 'notice-periods',
		...SHARED_LOOKUP_CONFIG
	}
} as const;

// JOB-POST SPECIAL ONLY (visible in Job Post sidebar)
const JOB_POST_SPECIAL = {
	'functional-areas': {
		name: 'functional-areas',
		...SHARED_LOOKUP_CONFIG
	},
	departments: {name: 'departments', ...SHARED_LOOKUP_CONFIG},

	benefits: {
		name: 'benefits',
		...SHARED_LOOKUP_CONFIG,
		formInputsSchema: getBenefitsSchema
	},

	certifications: {
		name: 'certifications',
		...SHARED_LOOKUP_CONFIG,
		withAlphabetFilter: true,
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
	'job-types': {name: 'job-types', ...SHARED_LOOKUP_CONFIG},

	// Context overrides (per your hints list):
	// job-post languages: alpha_num
	languages: {
		name: 'languages',
		...SHARED_LOOKUP_CONFIG,
		formInputsSchema: getWithNoteSchemaAlphaNum
	},

	// job-post notice-periods: alpha_num
	'notice-periods': {
		name: 'notice-periods',
		...SHARED_LOOKUP_CONFIG,
		formInputsSchema: getLookupSchemaAlphaNum
	}
} as const;

// JOB-SEEKER SPECIAL ONLY (visible in Job Seeker sidebar)
const JOB_SEEKER_SPECIAL = {
	universities: {name: 'universities', ...SHARED_LOOKUP_CONFIG},

	// study-majors: alpha_num_space (inside schema)
	'study-majors': {
		name: 'study-majors',
		...SHARED_LOOKUP_CONFIG,
		formInputsSchema: getStudyMajorsSchema
	},

	// functional-areas: alpha_num
	'functional-areas': {
		name: 'functional-areas',
		...SHARED_LOOKUP_CONFIG,
		formInputsSchema: getLookupSchemaAlphaNum
	},

	// genders / marital-statuses / visa-statuses: alpha_num_space
	genders: {
		name: 'genders',
		...SHARED_LOOKUP_CONFIG,
		formInputsSchema: getWithNoteSchemaAlphaNumSpace
	},
	'marital-statuses': {
		name: 'marital-statuses',
		...SHARED_LOOKUP_CONFIG,
		formInputsSchema: getWithNoteSchemaAlphaNumSpace
	},
	'visa-statuses': {
		name: 'visa-statuses',
		...SHARED_LOOKUP_CONFIG,
		formInputsSchema: getWithNoteSchemaAlphaNumSpace
	},

	// languages / hiring-sources / hiring-types: alpha_num
	languages: {
		name: 'languages',
		...SHARED_LOOKUP_CONFIG,
		formInputsSchema: getWithNoteSchemaAlphaNum
	},
	'hiring-sources': {
		name: 'hiring-sources',
		...SHARED_LOOKUP_CONFIG,
		formInputsSchema: getWithNoteSchemaAlphaNum
	},
	'hiring-types': {
		name: 'hiring-types',
		...SHARED_LOOKUP_CONFIG,
		formInputsSchema: getWithNoteSchemaAlphaNum
	},

	locations: {
		name: 'locations',
		...SHARED_LOOKUP_CONFIG,
		formInputsSchema: getLocationsSchema,
		SubmitFormComponent: LookupsSubmitFormWithMap
	},

	'expected-salary-percentage-ranges': {
		name: 'expected-salary-percentage-ranges',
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
