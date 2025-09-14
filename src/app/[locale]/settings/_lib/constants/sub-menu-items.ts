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
import {IUserLoginData} from '@users/_lib/models/user-data.interface';
import {INavItem} from '@theme/_lib/components/kb-main-layout/models/kb-main-layout.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {IWebsiteSettings} from '../models/website-settings.interface';
import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {ADMIN_SETTINGS_PERMISSIONS} from '../permissions/settings.permissions';
import {isSiteEmployer} from '@users/_lib/utils/user-type';

export const getSettingsSideMenuLinks = ({
	t,
	user,
	websiteSettings
}: {
	t: ITranslateFunction;
	user: IUserLoginData;
	websiteSettings?: IWebsiteSettings;
}): INavItem[] => {
	const {delegation_feature, enable_banned_candidate_screen} =
		websiteSettings || {};

	return [
		{
			label: t('user_roles'),
			route: USERS_SETTINGS_ROUTES.USER_ROLES,
			routesToActivate: [USERS_SETTINGS_ROUTES.USER_ROLES],
			requiredPermissions: [USER_PERMISSIONS.ROLES_LIST]
		},
		{
			label: t('users'),
			routesToActivate: [
				USERS_SETTINGS_ROUTES.USERS,
				USERS_SETTINGS_ROUTES.GRANTED_USERS,
				USERS_SETTINGS_ROUTES.GROUP_USERS
			],
			requiredPermissions: [USER_PERMISSIONS.ADMINS_LIST],
			...((delegation_feature ||
				hasPermissions({
					requiredPermissions: [USER_PERMISSIONS.USER_GROUP_LIST],
					userPermissions: user.permissions || []
				})) && {
				subItems: [
					{
						label: t('users'),
						route: USERS_SETTINGS_ROUTES.USERS_LIST,
						routesToActivate: [],
						isVisible: true
					},
					{
						label: t('granted_delegation'),
						route: USERS_SETTINGS_ROUTES.GRANTED_USERS,
						routesToActivate: [],
						isVisible: !!delegation_feature
					},
					{
						label: t('users_group'),
						route: USERS_SETTINGS_ROUTES.GROUP_USERS,
						routesToActivate: [],
						requiredPermissions: [USER_PERMISSIONS.USER_GROUP_LIST]
					}
				]
			})
		},
		{
			label: t('access_requests'),
			route: ADMIN_SETTINGS_ROUTES.ACCESS_REQUESTS,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.ACCESS_REQUESTS],
			isVisible:
				ADMIN_SETTINGS_PERMISSIONS.IS_VIEW_ACCESS_REQUEST_SETTINGS_PAGE(
					{user, websiteSettings}
				)
		},
		{
			label: t('hiring_programs'),
			route: ADMIN_SETTINGS_ROUTES.HIRING_PROGRAM,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.HIRING_PROGRAM],
			isVisible:
				ADMIN_SETTINGS_PERMISSIONS.IS_VIEW_HIRING_PROGRAMS_SETTINGS_PAGE(
					{user, websiteSettings}
				)
		},
		{
			label: t('organization_settings'),
			route: ADMIN_SETTINGS_ROUTES.ORG_STRUCTURE,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.ORG_STRUCTURE],
			requiredPermissions: [USER_PERMISSIONS.ORG_STRUCTURE_LIST]
		},
		{
			label: t('dropdown_values'),
			routesToActivate: [
				DROPDOWN_VALUES_ROUTES.JOB_SEEKER,
				DROPDOWN_VALUES_ROUTES.JOB_POST,
				DROPDOWN_VALUES_ROUTES.INTERNAL_DATABASE,
				DROPDOWN_VALUES_ROUTES.MULTI_EMPLOYER
			],
			isVisible: ADMIN_SETTINGS_PERMISSIONS.IS_VIEW_DROPDOWN_VALUES_PAGE({
				user,
				websiteSettings
			}),
			subItems: [
				{
					label: t('job_seeker'),
					routesToActivate: [
						`${DROPDOWN_VALUES_ROUTES.JOB_SEEKER}/*`
					],
					requiredPermissions: [
						USER_PERMISSIONS.DROPDOWN_VALUES_LIST
					],
					subItems: [
						...getSettingsJobSeekerDropdownRoutes({
							t,
							websiteSettings
						})
					]
				},
				{
					label: t('job_post'),
					routesToActivate: [`${DROPDOWN_VALUES_ROUTES.JOB_POST}/*`],
					requiredPermissions: [
						USER_PERMISSIONS.DROPDOWN_VALUES_LIST
					],
					subItems: [
						...getSettingsJobPostDropdownRoutes({
							t,
							websiteSettings
						})
					]
				},
				{
					label: t('internal_database'),
					routesToActivate: [
						`${DROPDOWN_VALUES_ROUTES.INTERNAL_DATABASE}/*`
					],
					isVisible:
						ADMIN_SETTINGS_PERMISSIONS.IS_VIEW_INTERNAL_DATABASE_PAGE(
							{
								user,
								websiteSettings
							}
						),
					subItems: [
						...getSettingsInternalDatabaseDropdownRoutes({t})
					]
				},
				{
					label: t('multi_employer'),
					routesToActivate: [
						`${DROPDOWN_VALUES_ROUTES.MULTI_EMPLOYER}/*`
					],
					isVisible:
						ADMIN_SETTINGS_PERMISSIONS.IS_VIEW_MULTI_EMPLOYER_SETTINGS_PAGE(
							{
								user
							}
						),
					subItems: [...getSettingsMultiEmployerDropdownRoutes({t})]
				}
			]
		},
		{
			label: t('banned_candidates'),
			route: ADMIN_SETTINGS_ROUTES.BANNED_CANDIDATES,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.BANNED_CANDIDATES],
			isVisible: !!enable_banned_candidate_screen
		},
		{
			label: t('offer_settings'),
			routesToActivate: [
				ADMIN_SETTINGS_ROUTES.OFFER_SETTINGS,
				`${ADMIN_SETTINGS_ROUTES.OFFER_SETTINGS}/*`
			],
			requiredPermissions: [
				USER_PERMISSIONS.OFFER_LETTER_LIST,
				USER_PERMISSIONS.OFFER_REQUISITION_CREATE,
				USER_PERMISSIONS.SALARY_SCALE_LEVELS_UPDATE,
				USER_PERMISSIONS.INTERNAL_BENCHMARK_LIST,
				USER_PERMISSIONS.SALARY_BENEFITS_LIST
			],
			subItems: [
				{
					label: t('offer_letter'),
					route: OFFER_SETTINGS_ROUTES.OFFER_LETTER,
					routesToActivate: [OFFER_SETTINGS_ROUTES.OFFER_LETTER],
					requiredPermissions: [USER_PERMISSIONS.OFFER_LETTER_LIST]
				},
				{
					label: t('routing_docs'),
					route: OFFER_SETTINGS_ROUTES.ROUTING_DOCS,
					routesToActivate: [OFFER_SETTINGS_ROUTES.ROUTING_DOCS],
					isVisible:
						ADMIN_SETTINGS_PERMISSIONS.IS_VIEW_ROUTING_DOCS_SETTINGS_PAGE(
							{
								user,
								websiteSettings
							}
						)
				},
				{
					label: t('offer_requisition_settings'),
					route: OFFER_SETTINGS_ROUTES.OFFER_REQUISITION,
					routesToActivate: [OFFER_SETTINGS_ROUTES.OFFER_REQUISITION],
					requiredPermissions: [
						USER_PERMISSIONS.OFFER_REQUISITION_CREATE
					]
				},
				{
					label: t('salary_scale'),
					route: OFFER_SETTINGS_ROUTES.SALARY_SCALE,
					routesToActivate: [
						OFFER_SETTINGS_ROUTES.SALARY_SCALE,
						`${OFFER_SETTINGS_ROUTES.SALARY_SCALE}/*`
					],
					requiredPermissions: [
						USER_PERMISSIONS.SALARY_SCALE_LEVELS_UPDATE,
						USER_PERMISSIONS.INTERNAL_BENCHMARK_LIST,
						USER_PERMISSIONS.SALARY_BENEFITS_LIST
					],
					subItems: [
						{
							label: t('salary_scale_structure'),
							route: OFFER_SETTINGS_ROUTES.SALARY_SCALE_STRUCTURE,
							routesToActivate: [
								OFFER_SETTINGS_ROUTES.SALARY_SCALE_STRUCTURE
							],
							requiredPermissions: [
								USER_PERMISSIONS.SALARY_SCALE_LEVELS_UPDATE
							]
						},
						{
							label: t('salary_range'),
							route: OFFER_SETTINGS_ROUTES.SALARY_RANGE,
							routesToActivate: [
								OFFER_SETTINGS_ROUTES.SALARY_RANGE
							],
							requiredPermissions: [
								USER_PERMISSIONS.SALARY_RANGE_LIST
							]
						},
						{
							label: t('benefits_and_deductions'),
							route: OFFER_SETTINGS_ROUTES.BENEFITS,
							routesToActivate: [OFFER_SETTINGS_ROUTES.BENEFITS],
							requiredPermissions: [
								USER_PERMISSIONS.SALARY_BENEFITS_LIST
							]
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
			requiredPermissions: [
				USER_PERMISSIONS.INTERVIEW_EXTRA_FIELDS_LIST,
				USER_PERMISSIONS.FACE_TO_FACE_INTERVIEW_EXTRA_FIELDS_LIST
			],
			subItems: [
				{
					label: t('interview_fields'),
					route: EXTRA_FIELDS_ROUTES.INTERVIEW_FORM,
					routesToActivate: [EXTRA_FIELDS_ROUTES.INTERVIEW_FORM],
					requiredPermissions: [
						USER_PERMISSIONS.INTERVIEW_EXTRA_FIELDS_LIST
					]
				},
				{
					label: t('face_to_face_interview'),
					route: EXTRA_FIELDS_ROUTES.FACE_TO_FACE_INTERVIEW,
					routesToActivate: [
						EXTRA_FIELDS_ROUTES.FACE_TO_FACE_INTERVIEW
					],
					requiredPermissions: [
						USER_PERMISSIONS.FACE_TO_FACE_INTERVIEW_EXTRA_FIELDS_LIST
					]
				}
			]
		},
		{
			label: t('job_vacancy'),
			route: ADMIN_SETTINGS_ROUTES.JOB_VACANCY_REQUISITION,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.JOB_VACANCY_REQUISITION],
			isVisible:
				ADMIN_SETTINGS_PERMISSIONS.IS_VIEW_JOB_VACANCY_SETTINGS_PAGE({
					user,
					websiteSettings
				})
		},
		{
			label: t('alert_templates'),
			route: ADMIN_SETTINGS_ROUTES.ALERT_TEMPLATES,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.ALERT_TEMPLATES],
			isVisible:
				ADMIN_SETTINGS_PERMISSIONS.IS_VIEW_ALERT_TEMPLATES_SETTINGS_PAGE(
					{
						user
					}
				)
		},
		{
			label: t('job_templates'),
			route: ADMIN_SETTINGS_ROUTES.JOB_TEMPLATES,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.JOB_TEMPLATES],
			isVisible:
				ADMIN_SETTINGS_PERMISSIONS.IS_VIEW_JOB_TEMPLATES_SETTINGS_PAGE({
					user
				})
		},
		{
			label: t('dynamic_documents'),
			route: ADMIN_SETTINGS_ROUTES.DYNAMIC_DOCUMENTS,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.DYNAMIC_DOCUMENTS],
			requiredPermissions: [USER_PERMISSIONS.DYNAMIC_DOCUMENT_LIST]
		},
		{
			label: t('stages_builder'),
			route: ADMIN_SETTINGS_ROUTES.STAGES_BUILDER,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.STAGES_BUILDER],
			requiredPermissions: [
				USER_PERMISSIONS.STAGE_BUILDER_LIST,
				USER_PERMISSIONS.STAGE_BUILDER_CREATE,
				USER_PERMISSIONS.STAGE_BUILDER_UPDATE,
				USER_PERMISSIONS.STAGE_BUILDER_DELETE
			],
			isVisible: isSiteEmployer({user})
		},
		{
			label: t('branding_theme'),
			route: ADMIN_SETTINGS_ROUTES.THEME,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.THEME],
			isVisible:
				ADMIN_SETTINGS_PERMISSIONS.IS_VIEW_BRANDING_SETTINGS_PAGE({
					user
				})
		},
		{
			label: t('questions_builder'),
			route: ADMIN_SETTINGS_ROUTES.JOB_QUESTION_BUILDER,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.JOB_QUESTION_BUILDER],
			requiredPermissions: [USER_PERMISSIONS.QUESTIONNAIRE_LIST]
		},
		{
			label: t('evaluation_forms_new'),
			routesToActivate: [
				ADMIN_SETTINGS_ROUTES.EVALUATION_FORM,
				`${ADMIN_SETTINGS_ROUTES.EVALUATION_FORM}/*`
			],
			requiredPermissions: [USER_PERMISSIONS.EVALUATION_FORM_LIST],
			subItems: [
				{
					label: t('evaluation_forms_list'),
					route: EVALUATION_FORM_ROUTES.LIST,
					routesToActivate: [EVALUATION_FORM_ROUTES.LIST],
					requiredPermissions: [USER_PERMISSIONS.EVALUATION_FORM_LIST]
				},
				{
					label: t('evaluation_forms_layouts'),
					route: EVALUATION_FORM_ROUTES.LAYOUT,
					routesToActivate: [EVALUATION_FORM_ROUTES.LAYOUT],
					requiredPermissions: [
						USER_PERMISSIONS.EVALUATION_FORM_LAYOUTS_LIST
					]
				},
				{
					label: t('evaluation_forms_themes'),
					route: EVALUATION_FORM_ROUTES.THEME,
					routesToActivate: [EVALUATION_FORM_ROUTES.THEME],
					requiredPermissions: [
						USER_PERMISSIONS.EVALUATION_FORM_THEME_LIST
					]
				}
			]
		},
		{
			label: t('inviews_targeted_profile'),
			route: ADMIN_SETTINGS_ROUTES.INVIEWS,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.INVIEWS],
			isVisible: ADMIN_SETTINGS_PERMISSIONS.IS_VIEW_INVIEWS_SETTINGS_PAGE(
				{
					user,
					websiteSettings
				}
			)
		},
		{
			label: t('survey_builder'),
			routesToActivate: [
				ADMIN_SETTINGS_ROUTES.SURVEY_BUILDER,
				`${ADMIN_SETTINGS_ROUTES.SURVEY_BUILDER}/*`
			],
			requiredPermissions: [
				USER_PERMISSIONS.SURVEY_LIST,
				USER_PERMISSIONS.SURVEY_LAYOUTS_LIST,
				USER_PERMISSIONS.SURVEY_THEME_LIST
			],
			subItems: [
				{
					label: t('survey_builder_list'),
					route: SURVEY_BUILDER_ROUTES.LIST,
					routesToActivate: [SURVEY_BUILDER_ROUTES.LIST],
					requiredPermissions: [USER_PERMISSIONS.SURVEY_LIST]
				},
				{
					label: t('surveys_layouts'),
					route: SURVEY_BUILDER_ROUTES.LAYOUT,
					routesToActivate: [SURVEY_BUILDER_ROUTES.LAYOUT],
					requiredPermissions: [USER_PERMISSIONS.SURVEY_LAYOUTS_LIST]
				},
				{
					label: t('surveys_themes'),
					route: SURVEY_BUILDER_ROUTES.THEME,
					routesToActivate: [SURVEY_BUILDER_ROUTES.THEME],
					requiredPermissions: [USER_PERMISSIONS.SURVEY_THEME_LIST]
				}
			]
		},
		{
			label: t('visa_management'),
			route: ADMIN_SETTINGS_ROUTES.VISA_MANAGEMENT,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.VISA_MANAGEMENT],
			requiredPermissions: [USER_PERMISSIONS.VISA_MANAGEMENT_LIST]
		},
		{
			label: t('reminders'),
			route: ADMIN_SETTINGS_ROUTES.REMINDERS,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.REMINDERS],
			isVisible:
				ADMIN_SETTINGS_PERMISSIONS.IS_VIEW_REMINDERS_SETTINGS_PAGE({
					user
				})
		},
		{
			label: t('extra_fields_menu_item'),
			route: ADMIN_SETTINGS_ROUTES.JOB_EXTRA_FIELDS,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.JOB_EXTRA_FIELDS],
			requiredPermissions: [USER_PERMISSIONS.JOB_EXTRA_FIELDS_LIST]
		},
		{
			label: t('exportable_fields_menu_item'),
			routesToActivate: [
				ADMIN_SETTINGS_ROUTES.EXPORTABLE_FIELDS,
				`${ADMIN_SETTINGS_ROUTES.EXPORTABLE_FIELDS}/*`
			],
			requiredPermissions: [USER_PERMISSIONS.EXPORTABLE_FIELDS_LIST],
			subItems: [
				{
					label: t('job-post_exportable_fields'),
					route: EXPORTABLE_FIELDS_ROUTES.JOB_POST,
					routesToActivate: [EXPORTABLE_FIELDS_ROUTES.JOB_POST],
					requiredPermissions: [
						USER_PERMISSIONS.EXPORTABLE_FIELDS_LIST
					]
				},
				{
					label: t('job-application_exportable_fields'),
					route: EXPORTABLE_FIELDS_ROUTES.JOB_APPLICATION,
					routesToActivate: [
						EXPORTABLE_FIELDS_ROUTES.JOB_APPLICATION
					],
					requiredPermissions: [
						USER_PERMISSIONS.EXPORTABLE_FIELDS_LIST
					]
				}
			]
		},
		{
			label: t('sorting_criteria'),
			route: ADMIN_SETTINGS_ROUTES.SORTING_CRITERIA,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.SORTING_CRITERIA],
			requiredPermissions: [USER_PERMISSIONS.SCORING_CRITERIA]
		},
		{
			label: t('dictionary'),
			route: ADMIN_SETTINGS_ROUTES.DICTIONARY,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.DICTIONARY],
			isVisible:
				ADMIN_SETTINGS_PERMISSIONS.IS_VIEW_DICTIONARY_SETTINGS_PAGE({
					user
				})
		},
		{
			label: t('assessment_builder'),
			route: ADMIN_SETTINGS_ROUTES.ASSESSMENT_BUILDER,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.ASSESSMENT_BUILDER],
			requiredPermissions: [USER_PERMISSIONS.ASSESSMENTS_LIST]
		},
		{
			label: t('audit_log_settings'),
			route: ADMIN_SETTINGS_ROUTES.AUDIT_LOG,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.AUDIT_LOG],
			isVisible:
				ADMIN_SETTINGS_PERMISSIONS.IS_VIEW_AUDIT_LOG_SETTINGS_PAGE({
					user
				})
		},
		{
			label: t('audit_log_security_settings'),
			route: ADMIN_SETTINGS_ROUTES.AUDIT_LOG_SECURITY,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.AUDIT_LOG_SECURITY],
			isVisible:
				ADMIN_SETTINGS_PERMISSIONS.IS_VIEW_AUDIT_SECURITY_SETTINGS_PAGE(
					{
						user
					}
				)
		}
	];
};

export const getSettingsJobSeekerDropdownRoutes = ({
	t,
	websiteSettings
}: {
	t: ITranslateFunction;
	websiteSettings?: IWebsiteSettings;
}): INavItem[] => {
	const {upload_cv_expected_salary_percentage_range_enabled} =
		websiteSettings || {};

	return [
		{
			label: t('sectors'),
			route: JOB_SEEKER_DROPDOWN_ROUTES.SECTORS,
			routesToActivate: [JOB_SEEKER_DROPDOWN_ROUTES.SECTORS],
			isVisible: true
		},
		{
			label: t('functional_area'),
			route: JOB_SEEKER_DROPDOWN_ROUTES.FUNCTIONAL_AREAS,
			routesToActivate: [JOB_SEEKER_DROPDOWN_ROUTES.FUNCTIONAL_AREAS],
			isVisible: true
		},
		{
			label: t('countries_cities'),
			route: JOB_SEEKER_DROPDOWN_ROUTES.COUNTRIES_AND_CITIES,
			routesToActivate: [JOB_SEEKER_DROPDOWN_ROUTES.COUNTRIES_AND_CITIES],
			isVisible: true
		},
		{
			label: t('education_level'),
			route: JOB_SEEKER_DROPDOWN_ROUTES.EDUCATION_LEVELS,
			routesToActivate: [JOB_SEEKER_DROPDOWN_ROUTES.EDUCATION_LEVELS],
			isVisible: true
		},
		{
			label: t('universities'),
			route: JOB_SEEKER_DROPDOWN_ROUTES.UNIVERSITIES,
			routesToActivate: [JOB_SEEKER_DROPDOWN_ROUTES.UNIVERSITIES],
			isVisible: true
		},
		{
			label: t('study_major'),
			route: JOB_SEEKER_DROPDOWN_ROUTES.STUDY_MAJORS,
			routesToActivate: [JOB_SEEKER_DROPDOWN_ROUTES.STUDY_MAJORS],
			isVisible: true
		},
		{
			label: t('experience_level'),
			route: JOB_SEEKER_DROPDOWN_ROUTES.EXPERIENCE_LEVEL,
			routesToActivate: [JOB_SEEKER_DROPDOWN_ROUTES.EXPERIENCE_LEVEL],
			isVisible: true
		},
		{
			label: t('gender'),
			route: JOB_SEEKER_DROPDOWN_ROUTES.GENDERS,
			routesToActivate: [JOB_SEEKER_DROPDOWN_ROUTES.GENDERS],
			isVisible: true
		},
		{
			label: t('marital_status'),
			route: JOB_SEEKER_DROPDOWN_ROUTES.MARITAL_STATUS,
			routesToActivate: [JOB_SEEKER_DROPDOWN_ROUTES.MARITAL_STATUS],
			isVisible: true
		},
		{
			label: t('visa_status'),
			route: JOB_SEEKER_DROPDOWN_ROUTES.VISA_STATUS,
			routesToActivate: [JOB_SEEKER_DROPDOWN_ROUTES.VISA_STATUS],
			isVisible: true
		},
		{
			label: t('skills'),
			route: JOB_SEEKER_DROPDOWN_ROUTES.SKILLS,
			routesToActivate: [JOB_SEEKER_DROPDOWN_ROUTES.SKILLS],
			isVisible: true
		},
		{
			label: t('languages'),
			route: JOB_SEEKER_DROPDOWN_ROUTES.LANGUAGES,
			routesToActivate: [JOB_SEEKER_DROPDOWN_ROUTES.LANGUAGES],
			isVisible: true
		},
		{
			label: t('hiring_sources'),
			route: JOB_SEEKER_DROPDOWN_ROUTES.HIRING_SOURCES,
			routesToActivate: [JOB_SEEKER_DROPDOWN_ROUTES.HIRING_SOURCES],
			isVisible: true
		},
		{
			label: t('hiring_types'),
			route: JOB_SEEKER_DROPDOWN_ROUTES.HIRING_TYPES,
			routesToActivate: [JOB_SEEKER_DROPDOWN_ROUTES.HIRING_TYPES],
			isVisible: true
		},
		{
			label: t('visa_management'),
			route: JOB_SEEKER_DROPDOWN_ROUTES.VISA_MANAGEMENT,
			routesToActivate: [JOB_SEEKER_DROPDOWN_ROUTES.VISA_MANAGEMENT],
			isVisible: true
		},
		{
			label: t('locations'),
			route: JOB_SEEKER_DROPDOWN_ROUTES.LOCATIONS,
			routesToActivate: [JOB_SEEKER_DROPDOWN_ROUTES.LOCATIONS],
			isVisible: true
		},
		{
			label: t('notice_periods'),
			route: JOB_SEEKER_DROPDOWN_ROUTES.NOTICE_PERIODS,
			routesToActivate: [JOB_SEEKER_DROPDOWN_ROUTES.NOTICE_PERIODS],
			isVisible: true
		},
		{
			label: t('expected_monthly_salary_percentage_ranges'),
			route: JOB_SEEKER_DROPDOWN_ROUTES.EXPECTED_SALARY_PERCENTAGE_RANGES,
			routesToActivate: [
				JOB_SEEKER_DROPDOWN_ROUTES.EXPECTED_SALARY_PERCENTAGE_RANGES
			],
			isVisible: !!upload_cv_expected_salary_percentage_range_enabled
		}
	];
};

export const getSettingsJobPostDropdownRoutes = ({
	t,
	websiteSettings
}: {
	t: ITranslateFunction;
	websiteSettings?: IWebsiteSettings;
}): INavItem[] => {
	const {ENABLE_SHARE_WTIH_CLIENT_KEY, enable_contract_type} =
		websiteSettings || {};

	return [
		{
			label: t('company'),
			route: JOB_POST_DROPDOWN_ROUTES.COMPANIES,
			routesToActivate: [JOB_POST_DROPDOWN_ROUTES.COMPANIES],
			isVisible: !!ENABLE_SHARE_WTIH_CLIENT_KEY
		},
		{
			label: t('sectors'),
			route: JOB_POST_DROPDOWN_ROUTES.SECTORS,
			routesToActivate: [JOB_POST_DROPDOWN_ROUTES.SECTORS],
			isVisible: true
		},
		{
			label: t('functional_area'),
			route: JOB_POST_DROPDOWN_ROUTES.FUNCTIONAL_AREAS,
			routesToActivate: [JOB_POST_DROPDOWN_ROUTES.FUNCTIONAL_AREAS],
			isVisible: true
		},
		{
			label: t('departments'),
			route: JOB_POST_DROPDOWN_ROUTES.DEPARTMENTS,
			routesToActivate: [JOB_POST_DROPDOWN_ROUTES.DEPARTMENTS],
			isVisible: true
		},
		{
			label: t('countries_cities'),
			route: JOB_POST_DROPDOWN_ROUTES.COUNTRIES_AND_CITIES,
			routesToActivate: [JOB_POST_DROPDOWN_ROUTES.COUNTRIES_AND_CITIES],
			isVisible: true
		},
		{
			label: t('education_level'),
			route: JOB_POST_DROPDOWN_ROUTES.EDUCATION_LEVELS,
			routesToActivate: [JOB_POST_DROPDOWN_ROUTES.EDUCATION_LEVELS],
			isVisible: true
		},
		{
			label: t('experience_level'),
			route: JOB_POST_DROPDOWN_ROUTES.EXPERIENCE_LEVEL,
			routesToActivate: [JOB_POST_DROPDOWN_ROUTES.EXPERIENCE_LEVEL],
			isVisible: true
		},
		{
			label: t('job_types'),
			route: JOB_POST_DROPDOWN_ROUTES.JOB_TYPES,
			routesToActivate: [JOB_POST_DROPDOWN_ROUTES.JOB_TYPES],
			isVisible: true
		},
		{
			label: t('gender'),
			route: JOB_POST_DROPDOWN_ROUTES.GENDERS,
			routesToActivate: [JOB_POST_DROPDOWN_ROUTES.GENDERS],
			isVisible: true
		},
		{
			label: t('marital_status'),
			route: JOB_POST_DROPDOWN_ROUTES.MARITAL_STATUS,
			routesToActivate: [JOB_POST_DROPDOWN_ROUTES.MARITAL_STATUS],
			isVisible: true
		},
		{
			label: t('visa_status'),
			route: JOB_POST_DROPDOWN_ROUTES.VISA_STATUS,
			routesToActivate: [JOB_POST_DROPDOWN_ROUTES.VISA_STATUS],
			isVisible: true
		},
		{
			label: t('skills'),
			route: JOB_POST_DROPDOWN_ROUTES.SKILLS,
			routesToActivate: [JOB_POST_DROPDOWN_ROUTES.SKILLS],
			isVisible: true
		},
		{
			label: t('languages'),
			route: JOB_POST_DROPDOWN_ROUTES.LANGUAGES,
			routesToActivate: [JOB_POST_DROPDOWN_ROUTES.LANGUAGES],
			isVisible: true
		},
		{
			label: t('benefits'),
			route: JOB_POST_DROPDOWN_ROUTES.BENEFITS,
			routesToActivate: [JOB_POST_DROPDOWN_ROUTES.BENEFITS],
			isVisible: true
		},
		{
			label: t('certificates'),
			route: JOB_POST_DROPDOWN_ROUTES.CERTIFICATES,
			routesToActivate: [JOB_POST_DROPDOWN_ROUTES.CERTIFICATES],
			isVisible: true
		},
		{
			label: t('age_groups'),
			route: JOB_POST_DROPDOWN_ROUTES.AGE_GROUPS,
			routesToActivate: [JOB_POST_DROPDOWN_ROUTES.AGE_GROUPS],
			isVisible: true
		},
		{
			label: t('notice_periods'),
			route: JOB_POST_DROPDOWN_ROUTES.NOTICE_PERIODS,
			routesToActivate: [JOB_POST_DROPDOWN_ROUTES.NOTICE_PERIODS],
			isVisible: true
		},
		{
			label: t('rejection_reasons'),
			route: JOB_POST_DROPDOWN_ROUTES.REJECTION_REASONS,
			routesToActivate: [JOB_POST_DROPDOWN_ROUTES.REJECTION_REASONS],
			isVisible: true
		},
		{
			label: t('hospitals'),
			route: JOB_POST_DROPDOWN_ROUTES.HOSPITALS,
			routesToActivate: [JOB_POST_DROPDOWN_ROUTES.HOSPITALS],
			isVisible: true
		},
		{
			label: t('contract_types'),
			route: JOB_POST_DROPDOWN_ROUTES.CONTRACT_TYPES,
			routesToActivate: [JOB_POST_DROPDOWN_ROUTES.CONTRACT_TYPES],
			isVisible: !!enable_contract_type
		},
		{
			label: t('contract_periods'),
			route: JOB_POST_DROPDOWN_ROUTES.CONTRACT_PERIODS,
			routesToActivate: [JOB_POST_DROPDOWN_ROUTES.CONTRACT_PERIODS],
			isVisible: true
		}
	];
};

export const getSettingsInternalDatabaseDropdownRoutes = ({
	t
}: {
	t: ITranslateFunction;
}): INavItem[] => [
	{
		label: t('current_statuses'),
		route: INTERNAL_DATABASE_DROPDOWN_ROUTES.CURRENT_STATUSES,
		routesToActivate: [INTERNAL_DATABASE_DROPDOWN_ROUTES.CURRENT_STATUSES],
		isVisible: true
	},
	{
		label: t('performance_results'),
		route: INTERNAL_DATABASE_DROPDOWN_ROUTES.PERFORMANCE_RESULTS,
		routesToActivate: [
			INTERNAL_DATABASE_DROPDOWN_ROUTES.PERFORMANCE_RESULTS
		],
		isVisible: true
	},
	{
		label: t('key_talents'),
		route: INTERNAL_DATABASE_DROPDOWN_ROUTES.KEY_TALENTS,
		routesToActivate: [INTERNAL_DATABASE_DROPDOWN_ROUTES.KEY_TALENTS],
		isVisible: true
	},
	{
		label: t('categories'),
		route: INTERNAL_DATABASE_DROPDOWN_ROUTES.CATEGORIES,
		routesToActivate: [INTERNAL_DATABASE_DROPDOWN_ROUTES.CATEGORIES],
		isVisible: true
	},
	{
		label: t('products'),
		route: INTERNAL_DATABASE_DROPDOWN_ROUTES.PRODUCTS,
		routesToActivate: [INTERNAL_DATABASE_DROPDOWN_ROUTES.PRODUCTS],
		isVisible: true
	},
	{
		label: t('specialties'),
		route: INTERNAL_DATABASE_DROPDOWN_ROUTES.SPECIALTIES,
		routesToActivate: [INTERNAL_DATABASE_DROPDOWN_ROUTES.SPECIALTIES],
		isVisible: true
	},
	{
		label: t('project_fields'),
		route: INTERNAL_DATABASE_DROPDOWN_ROUTES.PROJECT_FIELDS,
		routesToActivate: [INTERNAL_DATABASE_DROPDOWN_ROUTES.PROJECT_FIELDS],
		isVisible: true
	},
	{
		label: t('project_subfields'),
		route: INTERNAL_DATABASE_DROPDOWN_ROUTES.PROJECT_SUBFIELDS,
		routesToActivate: [INTERNAL_DATABASE_DROPDOWN_ROUTES.PROJECT_SUBFIELDS],
		isVisible: true
	},
	{
		label: t('specialties-types'),
		route: INTERNAL_DATABASE_DROPDOWN_ROUTES.SPECIALTIES_TYPES,
		routesToActivate: [INTERNAL_DATABASE_DROPDOWN_ROUTES.SPECIALTIES_TYPES],
		isVisible: true
	},
	{
		label: t('specialties-levels'),
		route: INTERNAL_DATABASE_DROPDOWN_ROUTES.SPECIALTIES_LEVELS,
		routesToActivate: [
			INTERNAL_DATABASE_DROPDOWN_ROUTES.SPECIALTIES_LEVELS
		],
		isVisible: true
	}
];

export const getSettingsMultiEmployerDropdownRoutes = ({
	t
}: {
	t: ITranslateFunction;
}): INavItem[] => [
	{
		label: t('company_sizes'),
		route: MULTI_EMPLOYER_DROPDOWN_ROUTES.COMPANY_SIZES,
		routesToActivate: [MULTI_EMPLOYER_DROPDOWN_ROUTES.COMPANY_SIZES],
		isVisible: true
	},
	{
		label: t('company_classifications'),
		route: MULTI_EMPLOYER_DROPDOWN_ROUTES.COMPANY_CLASSIFICATIONS,
		routesToActivate: [
			MULTI_EMPLOYER_DROPDOWN_ROUTES.COMPANY_CLASSIFICATIONS
		],
		isVisible: true
	},
	{
		label: t('company_types'),
		route: MULTI_EMPLOYER_DROPDOWN_ROUTES.COMPANY_TYPES,
		routesToActivate: [MULTI_EMPLOYER_DROPDOWN_ROUTES.COMPANY_TYPES],
		isVisible: true
	}
];
