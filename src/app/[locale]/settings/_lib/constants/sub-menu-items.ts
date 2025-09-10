/* eslint-disable max-lines */

import {
	USERS_SETTINGS_ROUTES,
	ADMIN_SETTINGS_ROUTES,
	DROPDOWN_VALUES_ROUTES,
	JOB_SEEKER_DROPDOWN_ROUTES,
	JOB_POST_DROPDOWN_ROUTES,
	INTERNAL_DATABASE_DROPDOWN_ROUTES,
	MULTI_EMPLOYER_DROPDOWN_ROUTES,
	OFFER_SETTINGS_ROUTES,
	EXTRA_FIELDS_ROUTES,
	EVALUATION_FORM_ROUTES,
	SURVEY_BUILDER_ROUTES,
	EXPORTABLE_FIELDS_ROUTES
} from '@settings/_lib/constants/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IUserLightDataWithPermissions} from '@users/_lib/models/user-data.interface';
import {INavItem} from '@theme/_lib/components/kb-main-layout/models/kb-main-layout.interface';
import {USER_TYPE} from '@users/_lib/models/user.enum';

export const getSettingsSideMenuLinks = ({
	t,
	user
}: {
	t: ITranslateFunction;
	user: IUserLightDataWithPermissions;
}): INavItem[] => [
	{
		label: t('user_roles'),
		route: USERS_SETTINGS_ROUTES.USER_ROLES,
		routesToActivate: [USERS_SETTINGS_ROUTES.USER_ROLES],
		requiredPermissions: [],
		allowedUserTypes: [USER_TYPE.ADMIN]
	},
	{
		label: t('users'),
		routesToActivate: [
			USERS_SETTINGS_ROUTES.USERS,
			USERS_SETTINGS_ROUTES.GRANTED_USERS,
			USERS_SETTINGS_ROUTES.GROUP_USERS
		],
		// requiredPermissions: ['ADMINS_LIST'],
		subItems: [
			{
				label: t('users'),
				route: USERS_SETTINGS_ROUTES.USERS,
				routesToActivate: []
			},
			{
				label: t('granted_delegation'),
				route: USERS_SETTINGS_ROUTES.GRANTED_USERS,
				routesToActivate: []
			},
			{
				label: t('users_group'),
				route: USERS_SETTINGS_ROUTES.GROUP_USERS,
				routesToActivate: []
				// Note: canViewUsersGroupTab flag required
			}
		]
	},
	{
		label: t('access_requests'),
		route: ADMIN_SETTINGS_ROUTES.ACCESS_REQUESTS,
		routesToActivate: [ADMIN_SETTINGS_ROUTES.ACCESS_REQUESTS]
		// requiredPermissions: ['ADMIN_ACCESS_REQUEST_LIST']
		// Note: requires websiteSettings.sso_enabled
	},
	{
		label: t('hiring_programs'),
		route: ADMIN_SETTINGS_ROUTES.HIRING_PROGRAM,
		routesToActivate: [ADMIN_SETTINGS_ROUTES.HIRING_PROGRAM]
		// requiredPermissions: ['HIRING_PROGRAM_LIST']
		// Note: requires websiteSettings?.hiring_program_enabled
	},
	{
		label: t('organization_settings'),
		route: ADMIN_SETTINGS_ROUTES.ORG_STRUCTURE,
		routesToActivate: [ADMIN_SETTINGS_ROUTES.ORG_STRUCTURE]
		// requiredPermissions: ['ORG_STRUCTURE_LIST']
	},
	{
		label: t('dropdown_values'),
		routesToActivate: [
			DROPDOWN_VALUES_ROUTES.JOB_SEEKER,
			DROPDOWN_VALUES_ROUTES.JOB_POST,
			DROPDOWN_VALUES_ROUTES.INTERNAL_DATABASE,
			DROPDOWN_VALUES_ROUTES.MULTI_EMPLOYER
		],
		// requiredPermissions: ['DROPDOWN_VALUES_LIST'],
		subItems: [
			{
				label: t('job_seeker'),
				routesToActivate: [`${DROPDOWN_VALUES_ROUTES.JOB_SEEKER}/*`],
				// requiredPermissions: ['DROPDOWN_VALUES_LIST'],
				subItems: [...getSettingsJobSeekerDropdownRoutes({t, user})]
			},
			{
				label: t('job_post'),
				routesToActivate: [`${DROPDOWN_VALUES_ROUTES.JOB_POST}/*`],
				// requiredPermissions: ['DROPDOWN_VALUES_LIST'],
				subItems: [...getSettingsJobPostDropdownRoutes({t, user})]
			},
			{
				label: t('internal_database'),
				routesToActivate: [
					`${DROPDOWN_VALUES_ROUTES.INTERNAL_DATABASE}/*`
				],
				// requiredPermissions: ['DROPDOWN_LIST'],
				// Note: requires websiteSettings.internal_database
				subItems: [
					...getSettingsInternalDatabaseDropdownRoutes({t, user})
				]
			},
			{
				label: t('multi_employer'),
				routesToActivate: [
					`${DROPDOWN_VALUES_ROUTES.MULTI_EMPLOYER}/*`
				],
				// allowedUserTypes: ['SITE_MANAGER'],
				subItems: [...getSettingsMultiEmployerDropdownRoutes({t, user})]
			}
		]
	},
	{
		label: t('banned_candidates'),
		route: ADMIN_SETTINGS_ROUTES.BANNED_CANDIDATES,
		routesToActivate: [ADMIN_SETTINGS_ROUTES.BANNED_CANDIDATES]
		// allowedUserTypes: ['SUPER_ADMIN']
		// Note: requires websiteSettings.enable_banned_candidate_screen
	},
	{
		label: t('offer_settings'),
		routesToActivate: [
			ADMIN_SETTINGS_ROUTES.OFFER_SETTINGS,
			`${ADMIN_SETTINGS_ROUTES.OFFER_SETTINGS}/*`
		],
		// requiredPermissions: [
		// 	'OFFER_LETTER_LIST',
		// 	'OFFER_REQUISITION_CREATE',
		// 	'SALARY_SCALE_LEVELS_UPDATE',
		// 	'INTERNAL_BENCHMARK_LIST',
		// 	'SALARY_BENEFITS_LIST'
		// ],
		subItems: [
			{
				label: t('offer_letter'),
				route: OFFER_SETTINGS_ROUTES.OFFER_LETTER,
				routesToActivate: [OFFER_SETTINGS_ROUTES.OFFER_LETTER]
				// requiredPermissions: ['OFFER_LETTER_LIST']
			},
			{
				label: t('routing_docs'),
				route: OFFER_SETTINGS_ROUTES.ROUTING_DOCS,
				routesToActivate: [OFFER_SETTINGS_ROUTES.ROUTING_DOCS]
				// requiredPermissions: ['ROUTING_DOC_LIST']
				// Note: requires websiteSettings.show_routing_docs
			},
			{
				label: t('offer_requisition_settings'),
				route: OFFER_SETTINGS_ROUTES.OFFER_REQUISITION,
				routesToActivate: [OFFER_SETTINGS_ROUTES.OFFER_REQUISITION]
				// requiredPermissions: ['OFFER_REQUISITION_CREATE']
			},
			{
				label: t('salary_scale'),
				route: OFFER_SETTINGS_ROUTES.SALARY_SCALE,
				routesToActivate: [
					OFFER_SETTINGS_ROUTES.SALARY_SCALE,
					`${OFFER_SETTINGS_ROUTES.SALARY_SCALE}/*`
				],
				// requiredPermissions: [
				// 	'SALARY_SCALE_LEVELS_UPDATE',
				// 	'INTERNAL_BENCHMARK_LIST',
				// 	'SALARY_BENEFITS_LIST'
				// ],
				subItems: [
					{
						label: t('salary_scale_structure'),
						route: OFFER_SETTINGS_ROUTES.SALARY_SCALE_STRUCTURE,
						routesToActivate: [
							OFFER_SETTINGS_ROUTES.SALARY_SCALE_STRUCTURE
						]
						// requiredPermissions: ['SALARY_SCALE_LEVELS_UPDATE']
					},
					{
						label: t('salary_range'),
						route: OFFER_SETTINGS_ROUTES.SALARY_RANGE,
						routesToActivate: [OFFER_SETTINGS_ROUTES.SALARY_RANGE]
						// requiredPermissions: ['SALARY_RANGE_LIST']
					},
					{
						label: t('benefits_and_deductions'),
						route: OFFER_SETTINGS_ROUTES.BENEFITS,
						routesToActivate: [OFFER_SETTINGS_ROUTES.BENEFITS]
						// requiredPermissions: ['SALARY_BENEFITS_LIST']
					}
				]
			}
		]
	},
	{
		label: t('interview_settings'),
		routesToActivate: [
			ADMIN_SETTINGS_ROUTES.EXTRA_FIELDS,
			`${ADMIN_SETTINGS_ROUTES.EXTRA_FIELDS}/*`
		],
		// requiredPermissions: [
		// 	'INTERVIEW_EXTRA_FIELDS_LIST',
		// 	'FACE_TO_FACE_INTERVIEW_EXTRA_FIELDS_LIST'
		// ],
		subItems: [
			{
				label: t('interview_fields'),
				route: EXTRA_FIELDS_ROUTES.INTERVIEW_FORM,
				routesToActivate: [EXTRA_FIELDS_ROUTES.INTERVIEW_FORM]
				// requiredPermissions: [
				// 	'FACE_TO_FACE_INTERVIEW_EXTRA_FIELDS_LIST'
				// ]
			},
			{
				label: t('face_to_face_interview'),
				route: EXTRA_FIELDS_ROUTES.FACE_TO_FACE_INTERVIEW,
				routesToActivate: [EXTRA_FIELDS_ROUTES.FACE_TO_FACE_INTERVIEW]
				// requiredPermissions: ['INTERVIEW_EXTRA_FIELDS_LIST']
			}
		]
	},
	{
		label: t('job_vacancy'),
		route: ADMIN_SETTINGS_ROUTES.JOB_VACANCY_REQUISITION,
		routesToActivate: [ADMIN_SETTINGS_ROUTES.JOB_VACANCY_REQUISITION]
		// requiredPermissions: ['JOB_VACANCY_REQUISITIONS_UPDATE']
		// Note: requires websiteSettings.job_vacancy_approver_cycle_enabled
	},
	{
		label: t('alert_templates'),
		route: ADMIN_SETTINGS_ROUTES.ALERT_TEMPLATES,
		routesToActivate: [ADMIN_SETTINGS_ROUTES.ALERT_TEMPLATES]
		// requiredPermissions: ['EMAIL_TEMPLATES_LIST'],
		// allowedUserTypes: ['SITE_ADMIN', 'SITE_MANAGER'] // !isEmployerSystem
	},
	{
		label: t('job_templates'),
		route: ADMIN_SETTINGS_ROUTES.JOB_TEMPLATES,
		routesToActivate: [ADMIN_SETTINGS_ROUTES.JOB_TEMPLATES]
		// requiredPermissions: ['JOB_TEMPLATES_LIST'],
		// allowedUserTypes: ['EMPLOYER', 'SITE_ADMIN'] // !isSiteMangerSystem
	},
	{
		label: t('dynamic_documents'),
		route: ADMIN_SETTINGS_ROUTES.DYNAMIC_DOCUMENTS,
		routesToActivate: [ADMIN_SETTINGS_ROUTES.DYNAMIC_DOCUMENTS]
		// requiredPermissions: ['DYNAMIC_DOCUMENT_LIST']
	},
	{
		label: t('stages_builder'),
		route: ADMIN_SETTINGS_ROUTES.STAGES_BUILDER,
		routesToActivate: [ADMIN_SETTINGS_ROUTES.STAGES_BUILDER]
		// requiredPermissions: [
		// 	'STAGE_BUILDER_LIST',
		// 	'STAGE_BUILDER_CREATE',
		// 	'STAGE_BUILDER_UPDATE',
		// 	'STAGE_BUILDER_DELETE'
		// ],
		// allowedUserTypes: ['SUPER_ADMIN', 'SITE_EMPLOYER']
	},
	{
		label: t('branding_theme'),
		route: ADMIN_SETTINGS_ROUTES.THEME,
		routesToActivate: [ADMIN_SETTINGS_ROUTES.THEME]
		// requiredPermissions: [
		// 	'THEME_SETTINGS_LIST',
		// 	'EVALUATION_FORM_LAYOUTS_LIST'
		// ],
		// allowedUserTypes: ['SITE_ADMIN', 'SITE_MANAGER'] // !isEmployerSystem
	},
	{
		label: t('questions_builder'),
		route: ADMIN_SETTINGS_ROUTES.JOB_QUESTION_BUILDER,
		routesToActivate: [ADMIN_SETTINGS_ROUTES.JOB_QUESTION_BUILDER]
		// requiredPermissions: ['QUESTIONNAIRE_LIST']
	},
	{
		label: t('evaluation_forms_new'),
		routesToActivate: [
			ADMIN_SETTINGS_ROUTES.EVALUATION_FORM,
			`${ADMIN_SETTINGS_ROUTES.EVALUATION_FORM}/*`
		],
		// requiredPermissions: ['EVALUATION_FORM_LIST'],
		subItems: [
			{
				label: t('evaluation_forms_list'),
				route: EVALUATION_FORM_ROUTES.LIST,
				routesToActivate: [EVALUATION_FORM_ROUTES.LIST]
				// requiredPermissions: ['EVALUATION_FORM_LIST']
			},
			{
				label: t('evaluation_forms_layouts'),
				route: EVALUATION_FORM_ROUTES.LAYOUT,
				routesToActivate: [EVALUATION_FORM_ROUTES.LAYOUT]
				// requiredPermissions: ['EVALUATION_FORM_LAYOUTS_LIST']
			},
			{
				label: t('evaluation_forms_themes'),
				route: EVALUATION_FORM_ROUTES.THEME,
				routesToActivate: [EVALUATION_FORM_ROUTES.THEME]
				// requiredPermissions: ['EVALUATION_FORM_THEME_LIST']
			}
		]
	},
	{
		label: t('inviews_targeted_profile'),
		route: ADMIN_SETTINGS_ROUTES.INVIEWS,
		routesToActivate: [ADMIN_SETTINGS_ROUTES.INVIEWS]
		// requiredPermissions: ['INVIEWS_TARGETED_PROFILE_LIST'],
		// allowedUserTypes: ['SITE_ADMIN', 'SITE_MANAGER'] // !isEmployerSystem
		// Note: requires websiteSettings?.inviews_settings?.enabled
	},
	{
		label: t('survey_builder'),
		routesToActivate: [
			ADMIN_SETTINGS_ROUTES.SURVEY_BUILDER,
			`${ADMIN_SETTINGS_ROUTES.SURVEY_BUILDER}/*`
		],
		// requiredPermissions: [
		// 	'SURVEY_LIST',
		// 	'SURVEY_LAYOUTS_LIST',
		// 	'SURVEY_THEME_LIST'
		// ],
		subItems: [
			{
				label: t('survey_builder_list'),
				route: SURVEY_BUILDER_ROUTES.LIST,
				routesToActivate: [SURVEY_BUILDER_ROUTES.LIST]
				// requiredPermissions: ['SURVEY_LIST']
			},
			{
				label: t('surveys_layouts'),
				route: SURVEY_BUILDER_ROUTES.LAYOUT,
				routesToActivate: [SURVEY_BUILDER_ROUTES.LAYOUT]
				// requiredPermissions: ['SURVEY_LAYOUTS_LIST']
			},
			{
				label: t('surveys_themes'),
				route: SURVEY_BUILDER_ROUTES.THEME,
				routesToActivate: [SURVEY_BUILDER_ROUTES.THEME]
				// requiredPermissions: ['SURVEY_THEME_LIST']
			}
		]
	},
	{
		label: t('visa_management'),
		route: ADMIN_SETTINGS_ROUTES.VISA_MANAGEMENT,
		routesToActivate: [ADMIN_SETTINGS_ROUTES.VISA_MANAGEMENT]
		// requiredPermissions: ['VISA_MANAGEMENT_LIST']
	},
	{
		label: t('reminders'),
		route: ADMIN_SETTINGS_ROUTES.REMINDERS,
		routesToActivate: [ADMIN_SETTINGS_ROUTES.REMINDERS]
		// requiredPermissions: ['SLA_REMINDER_LIST'],
		// allowedUserTypes: ['SITE_ADMIN', 'SITE_MANAGER'] // !isEmployerSystem
	},
	{
		label: t('extra_fields_menu_item'),
		route: ADMIN_SETTINGS_ROUTES.JOB_EXTRA_FIELDS,
		routesToActivate: [ADMIN_SETTINGS_ROUTES.JOB_EXTRA_FIELDS]
		// requiredPermissions: ['JOB_EXTRA_FIELDS_LIST']
	},
	{
		label: t('exportable_fields_menu_item'),
		routesToActivate: [
			ADMIN_SETTINGS_ROUTES.EXPORTABLE_FIELDS,
			`${ADMIN_SETTINGS_ROUTES.EXPORTABLE_FIELDS}/*`
		],
		// requiredPermissions: ['EXPORTABLE_FIELDS_LIST'],
		subItems: [
			{
				label: t('job-post_exportable_fields'),
				route: EXPORTABLE_FIELDS_ROUTES.JOB_POST,
				routesToActivate: [EXPORTABLE_FIELDS_ROUTES.JOB_POST]
				// requiredPermissions: ['EXPORTABLE_FIELDS_LIST']
			},
			{
				label: t('job-application_exportable_fields'),
				route: EXPORTABLE_FIELDS_ROUTES.JOB_APPLICATION,
				routesToActivate: [EXPORTABLE_FIELDS_ROUTES.JOB_APPLICATION]
				// requiredPermissions: ['EXPORTABLE_FIELDS_LIST']
			}
		]
	},
	{
		label: t('sorting_criteria'),
		route: ADMIN_SETTINGS_ROUTES.SORTING_CRITERIA,
		routesToActivate: [ADMIN_SETTINGS_ROUTES.SORTING_CRITERIA]
		// requiredPermissions: ['SCORING_CRITERIA']
	},
	{
		label: t('dictionary'),
		route: ADMIN_SETTINGS_ROUTES.DICTIONARY,
		routesToActivate: [ADMIN_SETTINGS_ROUTES.DICTIONARY]
		// requiredPermissions: ['DICTIONARY_LIST'],
		// allowedUserTypes: ['SITE_ADMIN', 'SITE_MANAGER'] // !isEmployerSystem
	},
	{
		label: t('assessment_builder'),
		route: ADMIN_SETTINGS_ROUTES.ASSESSMENT_BUILDER,
		routesToActivate: [ADMIN_SETTINGS_ROUTES.ASSESSMENT_BUILDER]
		// requiredPermissions: ['ASSESSMENTS_LIST']
	},
	{
		label: t('audit_log_settings'),
		route: ADMIN_SETTINGS_ROUTES.AUDIT_LOG,
		routesToActivate: [ADMIN_SETTINGS_ROUTES.AUDIT_LOG]
		// requiredPermissions: ['AUDIT_LOG_LIST'],
		// allowedUserTypes: ['SITE_ADMIN', 'SITE_MANAGER'] // !isEmployerSystem
	},
	{
		label: t('audit_log_security_settings'),
		route: ADMIN_SETTINGS_ROUTES.AUDIT_LOG_SECURITY,
		routesToActivate: [ADMIN_SETTINGS_ROUTES.AUDIT_LOG_SECURITY]
		// requiredPermissions: ['AUDIT_LOG_SECURITY_LIST'],
		// allowedUserTypes: ['SITE_ADMIN', 'SITE_MANAGER'] // !isEmployerSystem
	}
];

export const getSettingsJobSeekerDropdownRoutes = ({
	t,
	user: _user
}: {
	t: ITranslateFunction;
	user: IUserLightDataWithPermissions;
}): INavItem[] => [
	{
		label: t('sectors'),
		route: JOB_SEEKER_DROPDOWN_ROUTES.SECTORS,
		routesToActivate: [JOB_SEEKER_DROPDOWN_ROUTES.SECTORS]
	},
	{
		label: t('functional_area'),
		route: JOB_SEEKER_DROPDOWN_ROUTES.FUNCTIONAL_AREAS,
		routesToActivate: [JOB_SEEKER_DROPDOWN_ROUTES.FUNCTIONAL_AREAS]
	},
	{
		label: t('countries_cities'),
		route: JOB_SEEKER_DROPDOWN_ROUTES.COUNTRIES_AND_CITIES,
		routesToActivate: [JOB_SEEKER_DROPDOWN_ROUTES.COUNTRIES_AND_CITIES]
	},
	{
		label: t('education_level'),
		route: JOB_SEEKER_DROPDOWN_ROUTES.EDUCATION_LEVELS,
		routesToActivate: [JOB_SEEKER_DROPDOWN_ROUTES.EDUCATION_LEVELS]
	},
	{
		label: t('universities'),
		route: JOB_SEEKER_DROPDOWN_ROUTES.UNIVERSITIES,
		routesToActivate: [JOB_SEEKER_DROPDOWN_ROUTES.UNIVERSITIES]
	},
	{
		label: t('study_major'),
		route: JOB_SEEKER_DROPDOWN_ROUTES.STUDY_MAJORS,
		routesToActivate: [JOB_SEEKER_DROPDOWN_ROUTES.STUDY_MAJORS]
	},
	{
		label: t('experience_level'),
		route: JOB_SEEKER_DROPDOWN_ROUTES.EXPERIENCE_LEVEL,
		routesToActivate: [JOB_SEEKER_DROPDOWN_ROUTES.EXPERIENCE_LEVEL]
	},
	{
		label: t('gender'),
		route: JOB_SEEKER_DROPDOWN_ROUTES.GENDERS,
		routesToActivate: [JOB_SEEKER_DROPDOWN_ROUTES.GENDERS]
	},
	{
		label: t('marital_status'),
		route: JOB_SEEKER_DROPDOWN_ROUTES.MARITAL_STATUS,
		routesToActivate: [JOB_SEEKER_DROPDOWN_ROUTES.MARITAL_STATUS]
	},
	{
		label: t('visa_status'),
		route: JOB_SEEKER_DROPDOWN_ROUTES.VISA_STATUS,
		routesToActivate: [JOB_SEEKER_DROPDOWN_ROUTES.VISA_STATUS]
	},
	{
		label: t('skills'),
		route: JOB_SEEKER_DROPDOWN_ROUTES.SKILLS,
		routesToActivate: [JOB_SEEKER_DROPDOWN_ROUTES.SKILLS]
	},
	{
		label: t('languages'),
		route: JOB_SEEKER_DROPDOWN_ROUTES.LANGUAGES,
		routesToActivate: [JOB_SEEKER_DROPDOWN_ROUTES.LANGUAGES]
	},
	{
		label: t('hiring_sources'),
		route: JOB_SEEKER_DROPDOWN_ROUTES.HIRING_SOURCES,
		routesToActivate: [JOB_SEEKER_DROPDOWN_ROUTES.HIRING_SOURCES]
	},
	{
		label: t('hiring_types'),
		route: JOB_SEEKER_DROPDOWN_ROUTES.HIRING_TYPES,
		routesToActivate: [JOB_SEEKER_DROPDOWN_ROUTES.HIRING_TYPES]
	},
	{
		label: t('visa_management'),
		route: JOB_SEEKER_DROPDOWN_ROUTES.VISA_MANAGEMENT,
		routesToActivate: [JOB_SEEKER_DROPDOWN_ROUTES.VISA_MANAGEMENT]
	},
	{
		label: t('locations'),
		route: JOB_SEEKER_DROPDOWN_ROUTES.LOCATIONS,
		routesToActivate: [JOB_SEEKER_DROPDOWN_ROUTES.LOCATIONS]
	},
	{
		label: t('notice_periods'),
		route: JOB_SEEKER_DROPDOWN_ROUTES.NOTICE_PERIODS,
		routesToActivate: [JOB_SEEKER_DROPDOWN_ROUTES.NOTICE_PERIODS]
	},
	{
		label: t('expected_monthly_salary_percentage_ranges'),
		route: JOB_SEEKER_DROPDOWN_ROUTES.EXPECTED_SALARY_PERCENTAGE_RANGES,
		routesToActivate: [
			JOB_SEEKER_DROPDOWN_ROUTES.EXPECTED_SALARY_PERCENTAGE_RANGES
		]
		// Note: requires websiteSettings.upload_cv_expected_salary_percentage_range_enabled
	}
];

export const getSettingsJobPostDropdownRoutes = ({
	t,
	user: _user
}: {
	t: ITranslateFunction;
	user: IUserLightDataWithPermissions;
}): INavItem[] => [
	{
		label: t('company'),
		route: JOB_POST_DROPDOWN_ROUTES.COMPANIES,
		routesToActivate: [JOB_POST_DROPDOWN_ROUTES.COMPANIES]
		// Note: requires websiteSettings?.[ENABLE_SHARE_WTIH_CLIENT_KEY]
	},
	{
		label: t('sectors'),
		route: JOB_POST_DROPDOWN_ROUTES.SECTORS,
		routesToActivate: [JOB_POST_DROPDOWN_ROUTES.SECTORS]
	},
	{
		label: t('functional_area'),
		route: JOB_POST_DROPDOWN_ROUTES.FUNCTIONAL_AREAS,
		routesToActivate: [JOB_POST_DROPDOWN_ROUTES.FUNCTIONAL_AREAS]
	},
	{
		label: t('departments'),
		route: JOB_POST_DROPDOWN_ROUTES.DEPARTMENTS,
		routesToActivate: [JOB_POST_DROPDOWN_ROUTES.DEPARTMENTS]
	},
	{
		label: t('countries_cities'),
		route: JOB_POST_DROPDOWN_ROUTES.COUNTRIES_AND_CITIES,
		routesToActivate: [JOB_POST_DROPDOWN_ROUTES.COUNTRIES_AND_CITIES]
	},
	{
		label: t('education_level'),
		route: JOB_POST_DROPDOWN_ROUTES.EDUCATION_LEVELS,
		routesToActivate: [JOB_POST_DROPDOWN_ROUTES.EDUCATION_LEVELS]
	},
	{
		label: t('experience_level'),
		route: JOB_POST_DROPDOWN_ROUTES.EXPERIENCE_LEVEL,
		routesToActivate: [JOB_POST_DROPDOWN_ROUTES.EXPERIENCE_LEVEL]
	},
	{
		label: t('job_types'),
		route: JOB_POST_DROPDOWN_ROUTES.JOB_TYPES,
		routesToActivate: [JOB_POST_DROPDOWN_ROUTES.JOB_TYPES]
	},
	{
		label: t('gender'),
		route: JOB_POST_DROPDOWN_ROUTES.GENDERS,
		routesToActivate: [JOB_POST_DROPDOWN_ROUTES.GENDERS]
	},
	{
		label: t('marital_status'),
		route: JOB_POST_DROPDOWN_ROUTES.MARITAL_STATUS,
		routesToActivate: [JOB_POST_DROPDOWN_ROUTES.MARITAL_STATUS]
	},
	{
		label: t('visa_status'),
		route: JOB_POST_DROPDOWN_ROUTES.VISA_STATUS,
		routesToActivate: [JOB_POST_DROPDOWN_ROUTES.VISA_STATUS]
	},
	{
		label: t('skills'),
		route: JOB_POST_DROPDOWN_ROUTES.SKILLS,
		routesToActivate: [JOB_POST_DROPDOWN_ROUTES.SKILLS]
	},
	{
		label: t('languages'),
		route: JOB_POST_DROPDOWN_ROUTES.LANGUAGES,
		routesToActivate: [JOB_POST_DROPDOWN_ROUTES.LANGUAGES]
	},
	{
		label: t('benefits'),
		route: JOB_POST_DROPDOWN_ROUTES.BENEFITS,
		routesToActivate: [JOB_POST_DROPDOWN_ROUTES.BENEFITS]
	},
	{
		label: t('certificates'),
		route: JOB_POST_DROPDOWN_ROUTES.CERTIFICATES,
		routesToActivate: [JOB_POST_DROPDOWN_ROUTES.CERTIFICATES]
	},
	{
		label: t('age_groups'),
		route: JOB_POST_DROPDOWN_ROUTES.AGE_GROUPS,
		routesToActivate: [JOB_POST_DROPDOWN_ROUTES.AGE_GROUPS]
	},
	{
		label: t('notice_periods'),
		route: JOB_POST_DROPDOWN_ROUTES.NOTICE_PERIODS,
		routesToActivate: [JOB_POST_DROPDOWN_ROUTES.NOTICE_PERIODS]
	},
	{
		label: t('rejection_reasons'),
		route: JOB_POST_DROPDOWN_ROUTES.REJECTION_REASONS,
		routesToActivate: [JOB_POST_DROPDOWN_ROUTES.REJECTION_REASONS]
	},
	{
		label: t('hospitals'),
		route: JOB_POST_DROPDOWN_ROUTES.HOSPITALS,
		routesToActivate: [JOB_POST_DROPDOWN_ROUTES.HOSPITALS]
	},
	{
		label: t('contract_types'),
		route: JOB_POST_DROPDOWN_ROUTES.CONTRACT_TYPES,
		routesToActivate: [JOB_POST_DROPDOWN_ROUTES.CONTRACT_TYPES]
		// Note: requires websiteSettings.enable_contract_type
	},
	{
		label: t('contract_periods'),
		route: JOB_POST_DROPDOWN_ROUTES.CONTRACT_PERIODS,
		routesToActivate: [JOB_POST_DROPDOWN_ROUTES.CONTRACT_PERIODS]
	}
];

export const getSettingsInternalDatabaseDropdownRoutes = ({
	t,
	user: _user
}: {
	t: ITranslateFunction;
	user: IUserLightDataWithPermissions;
}): INavItem[] => [
	{
		label: t('current_statuses'),
		route: INTERNAL_DATABASE_DROPDOWN_ROUTES.CURRENT_STATUSES,
		routesToActivate: [INTERNAL_DATABASE_DROPDOWN_ROUTES.CURRENT_STATUSES]
	},
	{
		label: t('performance_results'),
		route: INTERNAL_DATABASE_DROPDOWN_ROUTES.PERFORMANCE_RESULTS,
		routesToActivate: [
			INTERNAL_DATABASE_DROPDOWN_ROUTES.PERFORMANCE_RESULTS
		]
	},
	{
		label: t('key_talents'),
		route: INTERNAL_DATABASE_DROPDOWN_ROUTES.KEY_TALENTS,
		routesToActivate: [INTERNAL_DATABASE_DROPDOWN_ROUTES.KEY_TALENTS]
	},
	{
		label: t('categories'),
		route: INTERNAL_DATABASE_DROPDOWN_ROUTES.CATEGORIES,
		routesToActivate: [INTERNAL_DATABASE_DROPDOWN_ROUTES.CATEGORIES]
	},
	{
		label: t('products'),
		route: INTERNAL_DATABASE_DROPDOWN_ROUTES.PRODUCTS,
		routesToActivate: [INTERNAL_DATABASE_DROPDOWN_ROUTES.PRODUCTS]
	},
	{
		label: t('specialties'),
		route: INTERNAL_DATABASE_DROPDOWN_ROUTES.SPECIALTIES,
		routesToActivate: [INTERNAL_DATABASE_DROPDOWN_ROUTES.SPECIALTIES]
	},
	{
		label: t('project_fields'),
		route: INTERNAL_DATABASE_DROPDOWN_ROUTES.PROJECT_FIELDS,
		routesToActivate: [INTERNAL_DATABASE_DROPDOWN_ROUTES.PROJECT_FIELDS]
	},
	{
		label: t('project_subfields'),
		route: INTERNAL_DATABASE_DROPDOWN_ROUTES.PROJECT_SUBFIELDS,
		routesToActivate: [INTERNAL_DATABASE_DROPDOWN_ROUTES.PROJECT_SUBFIELDS]
	},
	{
		label: t('specialties-types'),
		route: INTERNAL_DATABASE_DROPDOWN_ROUTES.SPECIALTIES_TYPES,
		routesToActivate: [INTERNAL_DATABASE_DROPDOWN_ROUTES.SPECIALTIES_TYPES]
	},
	{
		label: t('specialties-levels'),
		route: INTERNAL_DATABASE_DROPDOWN_ROUTES.SPECIALTIES_LEVELS,
		routesToActivate: [INTERNAL_DATABASE_DROPDOWN_ROUTES.SPECIALTIES_LEVELS]
	}
];

export const getSettingsMultiEmployerDropdownRoutes = ({
	t,
	user: _user
}: {
	t: ITranslateFunction;
	user: IUserLightDataWithPermissions;
}): INavItem[] => [
	{
		label: t('company_sizes'),
		route: MULTI_EMPLOYER_DROPDOWN_ROUTES.COMPANY_SIZES,
		routesToActivate: [MULTI_EMPLOYER_DROPDOWN_ROUTES.COMPANY_SIZES]
	},
	{
		label: t('company_classifications'),
		route: MULTI_EMPLOYER_DROPDOWN_ROUTES.COMPANY_CLASSIFICATIONS,
		routesToActivate: [
			MULTI_EMPLOYER_DROPDOWN_ROUTES.COMPANY_CLASSIFICATIONS
		]
	},
	{
		label: t('company_types'),
		route: MULTI_EMPLOYER_DROPDOWN_ROUTES.COMPANY_TYPES,
		routesToActivate: [MULTI_EMPLOYER_DROPDOWN_ROUTES.COMPANY_TYPES]
	}
];
