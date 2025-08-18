import AddLookupItemForm from '@settings/_lib/components/lookup/lookup-add-item-form/lookup-add-item-form';
import EditLookupItemForm from '@settings/_lib/components/lookup/lookup-edit-item-form/lookup-edit-item-form';

export const SETTINGS_ROUTES = {
	SECURITY: '/settings/security',
	GENERAL: '/settings/general',
	NOTIFICATION_SETTINGS: '/settings/notification-settings',
	DICTIONARY_SETTINGS: '/settings/dictionary'
};

export const LOOKUPS = {
	LOCATIONS: '/settings/locations/list'
};

export const OFFER_SETTINGS_ROUTES = {
	OFFER_LETTERS: '/settings/offer-letters/list',
	ADD_OFFER_LETTER: '/settings/offer-letters/add-offer-letter',
	EDIT_OFFER_LETTER:
		'/settings/offer-letters/edit-offer-letter/[offerLetterId]'
};

export const JOB_TEMPLATE_SETTINGS_ROUTES = {
	JOB_TEMPLATES: '/settings/job-templates/list',
	ADD_JOB_TEMPLATE: '/settings/job-templates/add-job-template',
	EDIT_JOB_TEMPLATE:
		'/settings/job-templates/edit-job-template/[jobTemplateId]'
};

export const EMPLOYEES_SETTINGS_ROUTES = {
	EMPLOYEES: '/settings/employees',
	NEW_EMPLOYEE: '/settings/employees/add-employee',
	EDIT_EMPLOYEE: '/settings/employees/edit-employee/[employeeId]'
};

const PERMISSIONS = {
	add: ['job_post_create'],
	edit: ['job_post_update'],
	deleteRestore: ['job_post_delete_restore']
}; //TODO: to be auto filled after permissions ready

const SHARED_CONFIG = {
	AddFormComponent: AddLookupItemForm,
	EditFormComponent: EditLookupItemForm
};

const SHARED_LOOKUPS_ITEMS = {
	sectors: {
		name: 'sectors',
		requiredPermissions: PERMISSIONS,
		...SHARED_CONFIG
	},
	'functional-areas': {
		name: 'functional-areas',
		requiredPermissions: PERMISSIONS,
		...SHARED_CONFIG
	},
	'countries-and-cities': {
		name: 'countries-and-cities',
		requiredPermissions: PERMISSIONS,
		...SHARED_CONFIG
	},
	'education-levels': {
		name: 'education-levels',
		requiredPermissions: PERMISSIONS,
		...SHARED_CONFIG
	},
	'experience-level': {
		name: 'experience-level',
		requiredPermissions: PERMISSIONS,
		...SHARED_CONFIG
	},
	genders: {
		name: 'genders',
		requiredPermissions: PERMISSIONS,
		...SHARED_CONFIG
	},
	'marital-status': {
		name: 'marital-status',
		requiredPermissions: PERMISSIONS,
		...SHARED_CONFIG
	},
	'visa-status': {
		name: 'visa-status',
		requiredPermissions: PERMISSIONS,
		...SHARED_CONFIG
	},
	skills: {
		name: 'skills',
		requiredPermissions: PERMISSIONS,
		...SHARED_CONFIG
	},
	languages: {
		name: 'languages',
		requiredPermissions: PERMISSIONS,
		...SHARED_CONFIG
	},
	'notice-periods': {
		name: 'notice-periods',
		requiredPermissions: PERMISSIONS,
		...SHARED_CONFIG
	}
};

export const DROPDOWN_VALUES = {
	job_post: {
		companies: {
			name: 'companies',
			requiredPermissions: PERMISSIONS,
			...SHARED_CONFIG
		},
		departments: {
			name: 'departments',
			requiredPermissions: PERMISSIONS,
			...SHARED_CONFIG
		},
		hospitals: {
			name: 'hospitals',
			requiredPermissions: PERMISSIONS,
			...SHARED_CONFIG
		},
		'contract-types': {
			name: 'contract-types',
			requiredPermissions: PERMISSIONS,
			...SHARED_CONFIG
		},
		'contract-periods': {
			name: 'contract-periods',
			requiredPermissions: PERMISSIONS,
			...SHARED_CONFIG
		},
		...SHARED_LOOKUPS_ITEMS
	},

	job_seeker: {
		universities: {
			name: 'universities',
			requiredPermissions: PERMISSIONS,
			...SHARED_CONFIG
		},
		'study-majors': {
			name: 'study-majors',
			requiredPermissions: PERMISSIONS,
			...SHARED_CONFIG
		},
		'hiring-sources': {
			name: 'hiring-sources',
			requiredPermissions: PERMISSIONS,
			...SHARED_CONFIG
		},
		'hiring-types': {
			name: 'hiring-types',
			requiredPermissions: PERMISSIONS,
			...SHARED_CONFIG
		},
		'visa-management': {
			name: 'visa-management',
			requiredPermissions: PERMISSIONS,
			...SHARED_CONFIG
		},
		'expected-salary-percentage-ranges': {
			name: 'expected-salary-percentage-ranges',
			requiredPermissions: PERMISSIONS,
			...SHARED_CONFIG
		},
		...SHARED_LOOKUPS_ITEMS
	}
};
