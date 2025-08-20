import AddLookupItemForm from '@settings/_lib/components/lookup/lookup-add-item-form/lookup-add-item-form';
import EditLookupItemForm from '@settings/_lib/components/lookup/lookup-edit-item-form/lookup-edit-item-form';
import LookupSubmitForm from '@settings/_lib/components/lookup/lookup-submit-form/lookup-submit-form';
import {getLookupSchemaForm} from '../utils/lookups-schema';
import {KbListSecondaryCard} from '@bloovo/web-core/ui';

const PERMISSIONS = {
	add: [],
	edit: [],
	deleteRestore: []
}; //TODO: to be auto filled after permissions ready

const SHARED_LOOKUP_CONFIG = {
	AddFormComponent: AddLookupItemForm,
	EditFormComponent: EditLookupItemForm,
	SubmitForm: LookupSubmitForm,
	ListComponent: KbListSecondaryCard,
	formInputsSchema: getLookupSchemaForm
};

const SHARED_LOOKUPS_ITEMS = {
	sectors: {
		name: 'sectors',
		requiredPermissions: PERMISSIONS,
		...SHARED_LOOKUP_CONFIG
	},
	'functional-areas': {
		name: 'functional-areas',
		requiredPermissions: PERMISSIONS,
		...SHARED_LOOKUP_CONFIG
	},
	'countries-and-cities': {
		name: 'countries-and-cities',
		requiredPermissions: PERMISSIONS,
		...SHARED_LOOKUP_CONFIG
	},
	'education-levels': {
		name: 'education-levels',
		requiredPermissions: PERMISSIONS,
		...SHARED_LOOKUP_CONFIG
	},
	'experience-level': {
		name: 'experience-level',
		requiredPermissions: PERMISSIONS,
		...SHARED_LOOKUP_CONFIG
	},
	genders: {
		name: 'genders',
		requiredPermissions: PERMISSIONS,
		...SHARED_LOOKUP_CONFIG
	},
	'marital-status': {
		name: 'marital-status',
		requiredPermissions: PERMISSIONS,
		...SHARED_LOOKUP_CONFIG
	},
	'visa-status': {
		name: 'visa-status',
		requiredPermissions: PERMISSIONS,
		...SHARED_LOOKUP_CONFIG
	},
	skills: {
		name: 'skills',
		requiredPermissions: PERMISSIONS,
		...SHARED_LOOKUP_CONFIG
	},
	languages: {
		name: 'languages',
		requiredPermissions: PERMISSIONS,
		...SHARED_LOOKUP_CONFIG
	},
	'notice-periods': {
		name: 'notice-periods',
		requiredPermissions: PERMISSIONS,
		...SHARED_LOOKUP_CONFIG
	}
};

export const DROPDOWN_VALUES_CONFIG = {
	job_post: {
		companies: {
			name: 'companies',
			requiredPermissions: PERMISSIONS,
			...SHARED_LOOKUP_CONFIG
		},
		departments: {
			name: 'departments',
			requiredPermissions: PERMISSIONS,
			...SHARED_LOOKUP_CONFIG
		},
		hospitals: {
			name: 'hospitals',
			requiredPermissions: PERMISSIONS,
			...SHARED_LOOKUP_CONFIG
		},
		'contract-types': {
			name: 'contract-types',
			requiredPermissions: PERMISSIONS,
			...SHARED_LOOKUP_CONFIG
		},
		'contract-periods': {
			name: 'contract-periods',
			requiredPermissions: PERMISSIONS,
			...SHARED_LOOKUP_CONFIG
		},
		...SHARED_LOOKUPS_ITEMS
	},

	job_seeker: {
		universities: {
			name: 'universities',
			requiredPermissions: PERMISSIONS,
			...SHARED_LOOKUP_CONFIG
		},
		'study-majors': {
			name: 'study-majors',
			requiredPermissions: PERMISSIONS,
			...SHARED_LOOKUP_CONFIG
		},
		'hiring-sources': {
			name: 'hiring-sources',
			requiredPermissions: PERMISSIONS,
			...SHARED_LOOKUP_CONFIG
		},
		'hiring-types': {
			name: 'hiring-types',
			requiredPermissions: PERMISSIONS,
			...SHARED_LOOKUP_CONFIG
		},
		'visa-management': {
			name: 'visa-management',
			requiredPermissions: PERMISSIONS,
			...SHARED_LOOKUP_CONFIG
		},
		'expected-salary-percentage-ranges': {
			name: 'expected-salary-percentage-ranges',
			requiredPermissions: PERMISSIONS,
			...SHARED_LOOKUP_CONFIG
		},
		...SHARED_LOOKUPS_ITEMS
	}
};
