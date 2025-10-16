/* eslint-disable max-lines */

import {
	USERS_SETTINGS_ROUTES,
	ADMIN_SETTINGS_ROUTES,
	OFFER_SETTINGS_ROUTES,
	EXTRA_FIELDS_ROUTES,
	EVALUATION_FORM_ROUTES,
	SURVEY_BUILDER_ROUTES,
	EXPORTABLE_FIELDS_ROUTES
} from '@settings/_lib/constants/routes.constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {INavItem} from '@theme/_lib/components/kb-main-layout/models/kb-main-layout.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {IWebsiteSettings} from '../models/website-settings.interface';
import {ADMIN_SETTINGS_PERMISSIONS} from '../permissions/settings.permissions';
import {SETTINGS_USERS_PERMISSIONS} from '../permissions/settings.users.permissions';
import {SETTINGS_INTERVIEWS_PERMISSIONS} from '../permissions/settings.interivews.permissions';
import {SETTINGS_OFFERS_PERMISSIONS} from '../permissions/settings.offers.permissions';
import {SETTINGS_STAGE_BUILDER_PERMISSIONS} from '../permissions/settings.stages-builder.permissions';
import {SETTINGS_NOTIFICATIONS_PERMISSIONS} from '../permissions/settings.notifications.permissions';
import {SETTINGS_HIRING_PROGRAM_PERMISSIONS} from '../permissions/settings.hiring-program.permissions';
import {
	SETTINGS_LOOKUPS_CRUD_PERMISSIONS,
	SETTINGS_LOOKUPS_PERMISSIONS
} from '../permissions/settings.lookups.permissions';
import {SETTINGS_ORGANIZATIONS_PERMISSIONS} from '../permissions/settings.organizations.permissions';
import {SETTINGS_BUILDER_PERMISSIONS} from '../permissions/settings.builder.permissions';
import {
	JOB_POST_LOOKUPS_ROUTES,
	JOB_SEEKER_LOOKUPS_ROUTES,
	LOOKUPS_VALUES_ROUTES,
	MULTI_EMPLOYER_LOOKUPS_ROUTES
} from './lookups.routes.contstants';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';

export const getSettingsSideMenuLinks = ({
	t,
	user,
	websiteSettings
}: {
	t: ITranslateFunction;
	user?: IUserFullData;
	websiteSettings?: IWebsiteSettings;
}): INavItem[] => {
	if (!user) return [];
	const {permissions} = user || {};

	return [
		{
			label: t('user_roles'),
			route: USERS_SETTINGS_ROUTES.USER_ROLES,
			routesToActivate: [USERS_SETTINGS_ROUTES.USER_ROLES],
			...SETTINGS_USERS_PERMISSIONS.canViewUserRolesSettingsPage()
		},
		{
			label: t('users'),
			routesToActivate: [
				USERS_SETTINGS_ROUTES.USERS,
				USERS_SETTINGS_ROUTES.GRANTED_USERS,
				USERS_SETTINGS_ROUTES.GROUP_USERS
			],
			requiredPermissions:
				SETTINGS_USERS_PERMISSIONS.canViewUserSettingsPage({
					user,
					websiteSettings
				}).requiredPermissions,
			...(SETTINGS_USERS_PERMISSIONS.canViewUserSettingsPage({
				user,
				websiteSettings
			}).isVisible && {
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
						...SETTINGS_USERS_PERMISSIONS.canViewGrantedUsersSettingsPage(
							{
								websiteSettings
							}
						)
					},
					{
						label: t('users_group'),
						route: USERS_SETTINGS_ROUTES.GROUP_USERS,
						routesToActivate: [],
						...SETTINGS_USERS_PERMISSIONS.canViewUserGroupsSettingsPage()
					}
				]
			})
		},
		{
			label: t('access_requests'),
			route: ADMIN_SETTINGS_ROUTES.ACCESS_REQUESTS,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.ACCESS_REQUESTS],
			...ADMIN_SETTINGS_PERMISSIONS.canViewAccessRequestSettingsPage({
				user,
				websiteSettings
			})
		},
		{
			label: t('hiring_programs'),
			route: ADMIN_SETTINGS_ROUTES.HIRING_PROGRAM,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.HIRING_PROGRAM],
			...SETTINGS_HIRING_PROGRAM_PERMISSIONS.canViewHiringProgramsSettingsPage(
				{
					user,
					websiteSettings
				}
			)
		},
		{
			label: t('organization_settings'),
			route: ADMIN_SETTINGS_ROUTES.ORG_STRUCTURE,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.ORG_STRUCTURE],
			...SETTINGS_ORGANIZATIONS_PERMISSIONS.canViewOrganizationSettingsPage()
		},
		{
			label: t('dropdown_values'),
			routesToActivate: [
				LOOKUPS_VALUES_ROUTES.JOB_SEEKER,
				LOOKUPS_VALUES_ROUTES.JOB_POST,
				LOOKUPS_VALUES_ROUTES.MULTI_EMPLOYER,
				`${LOOKUPS_VALUES_ROUTES.JOB_POST}/*`,
				`${LOOKUPS_VALUES_ROUTES.JOB_SEEKER}/*`
			],
			...SETTINGS_LOOKUPS_PERMISSIONS.canViewLookupsValuesPage({
				user,
				websiteSettings
			}),
			subItems: [
				{
					label: t('job_seeker'),
					routesToActivate: [`${LOOKUPS_VALUES_ROUTES.JOB_SEEKER}/*`],
					requiredPermissions: [
						USER_PERMISSIONS.DROPDOWN_VALUES_LIST
					],
					subItems: [
						...getSettingsJobSeekerDropdownRoutes({
							t,
							websiteSettings,
							permissions
						})
					]
				},
				{
					label: t('job_post'),
					routesToActivate: [`${LOOKUPS_VALUES_ROUTES.JOB_POST}/*`],
					requiredPermissions: [
						USER_PERMISSIONS.DROPDOWN_VALUES_LIST
					],
					subItems: [
						...getSettingsJobPostDropdownRoutes({
							t,
							websiteSettings,
							permissions
						})
					]
				},
				{
					label: t('multi_employer'),
					routesToActivate: [
						`${LOOKUPS_VALUES_ROUTES.MULTI_EMPLOYER}/*`
					],

					...SETTINGS_LOOKUPS_PERMISSIONS.canViewMultiEmployerSettingsPage(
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
			...ADMIN_SETTINGS_PERMISSIONS.canViewBannedCandidatesSettingsPage({
				websiteSettings
			})
		},
		{
			label: t('offer_settings'),
			routesToActivate: [
				ADMIN_SETTINGS_ROUTES.OFFER_SETTINGS,
				`${ADMIN_SETTINGS_ROUTES.OFFER_SETTINGS}/*`
			],
			...SETTINGS_OFFERS_PERMISSIONS.canViewOfferSettingsPage(),
			subItems: [
				{
					label: t('offer_letter'),
					route: OFFER_SETTINGS_ROUTES.OFFER_LETTER,
					routesToActivate: [OFFER_SETTINGS_ROUTES.OFFER_LETTER],
					...SETTINGS_OFFERS_PERMISSIONS.canViewOfferLetterSettingsPage()
				},
				{
					label: t('routing_docs'),
					route: OFFER_SETTINGS_ROUTES.ROUTING_DOCS,
					routesToActivate: [OFFER_SETTINGS_ROUTES.ROUTING_DOCS],
					...SETTINGS_OFFERS_PERMISSIONS.canViewRoutingDocsSettingsPage(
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
					...SETTINGS_OFFERS_PERMISSIONS.canViewOfferRequisitionSettingsPage()
				},
				{
					label: t('salary_scale'),
					route: OFFER_SETTINGS_ROUTES.SALARY_SCALE,
					routesToActivate: [
						OFFER_SETTINGS_ROUTES.SALARY_SCALE,
						`${OFFER_SETTINGS_ROUTES.SALARY_SCALE}/*`
					],
					...ADMIN_SETTINGS_PERMISSIONS.canViewSalaryScaleSettingsPage(),
					subItems: [
						{
							label: t('salary_scale_structure'),
							route: OFFER_SETTINGS_ROUTES.SALARY_SCALE_STRUCTURE,
							routesToActivate: [
								OFFER_SETTINGS_ROUTES.SALARY_SCALE_STRUCTURE
							],
							...ADMIN_SETTINGS_PERMISSIONS.canViewSalaryScaleStructureSettingsPage()
						},
						{
							label: t('salary_range'),
							route: OFFER_SETTINGS_ROUTES.SALARY_RANGE,
							routesToActivate: [
								OFFER_SETTINGS_ROUTES.SALARY_RANGE
							],
							...ADMIN_SETTINGS_PERMISSIONS.canViewSalaryRangeSettingsPage()
						},
						{
							label: t('benefits_and_deductions'),
							route: OFFER_SETTINGS_ROUTES.BENEFITS,
							routesToActivate: [OFFER_SETTINGS_ROUTES.BENEFITS],
							...ADMIN_SETTINGS_PERMISSIONS.canViewSalaryBenefitsSettingsPage()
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
			...SETTINGS_INTERVIEWS_PERMISSIONS.canViewInterviewSettingsPage(),
			subItems: [
				{
					label: t('interview_fields'),
					route: EXTRA_FIELDS_ROUTES.INTERVIEW_FORM,
					routesToActivate: [EXTRA_FIELDS_ROUTES.INTERVIEW_FORM],
					...SETTINGS_INTERVIEWS_PERMISSIONS.canViewInterviewFieldSettingsPage()
				},
				{
					label: t('face_to_face_interview'),
					route: EXTRA_FIELDS_ROUTES.FACE_TO_FACE_INTERVIEW,
					routesToActivate: [
						EXTRA_FIELDS_ROUTES.FACE_TO_FACE_INTERVIEW
					],
					...SETTINGS_INTERVIEWS_PERMISSIONS.canViewInterviewFaceToFaceSettingsPage()
				}
			]
		},
		{
			label: t('job_vacancy'),
			route: ADMIN_SETTINGS_ROUTES.JOB_VACANCY_REQUISITION,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.JOB_VACANCY_REQUISITION],
			...ADMIN_SETTINGS_PERMISSIONS.canViewJobVacancySettingsPage({
				user,
				websiteSettings
			})
		},
		{
			label: t('alert_templates'),
			route: ADMIN_SETTINGS_ROUTES.ALERT_TEMPLATES,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.ALERT_TEMPLATES],
			...SETTINGS_NOTIFICATIONS_PERMISSIONS.canViewAlertTemplatesSettingsPage(
				{
					user
				}
			)
		},
		{
			label: t('job_templates'),
			route: ADMIN_SETTINGS_ROUTES.JOB_TEMPLATES,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.JOB_TEMPLATES],
			...SETTINGS_NOTIFICATIONS_PERMISSIONS.canViewJobTemplatesSettingsPage(
				{
					user
				}
			)
		},
		{
			label: t('dynamic_documents'),
			route: ADMIN_SETTINGS_ROUTES.DYNAMIC_DOCUMENTS,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.DYNAMIC_DOCUMENTS],
			...SETTINGS_OFFERS_PERMISSIONS.canViewDynamicDocumentsSettingsPage()
		},
		{
			label: t('stages_builder'),
			route: ADMIN_SETTINGS_ROUTES.STAGES_BUILDER,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.STAGES_BUILDER],
			...SETTINGS_STAGE_BUILDER_PERMISSIONS.canViewStagesBuilderSettingsPage(
				{
					user
				}
			)
		},
		{
			label: t('branding_theme'),
			route: ADMIN_SETTINGS_ROUTES.THEME,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.THEME],
			...ADMIN_SETTINGS_PERMISSIONS.canViewBrandingSettingsPage({
				user
			})
		},
		{
			label: t('questions_builder'),
			route: ADMIN_SETTINGS_ROUTES.JOB_QUESTION_BUILDER,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.JOB_QUESTION_BUILDER],
			...SETTINGS_BUILDER_PERMISSIONS.canViewQuestionsBuilderPage()
		},
		{
			label: t('evaluation_forms_new'),
			routesToActivate: [
				ADMIN_SETTINGS_ROUTES.EVALUATION_FORM,
				`${ADMIN_SETTINGS_ROUTES.EVALUATION_FORM}/*`
			],
			...SETTINGS_BUILDER_PERMISSIONS.canViewEvaluationFormsPage(),
			subItems: [
				{
					label: t('evaluation_forms_list'),
					route: EVALUATION_FORM_ROUTES.LIST,
					routesToActivate: [EVALUATION_FORM_ROUTES.LIST],
					...SETTINGS_BUILDER_PERMISSIONS.canViewEvaluationFormsPage()
				},
				{
					label: t('evaluation_forms_layouts'),
					route: EVALUATION_FORM_ROUTES.LAYOUT,
					routesToActivate: [EVALUATION_FORM_ROUTES.LAYOUT],
					...SETTINGS_BUILDER_PERMISSIONS.canViewEvaluationFormLayoutsPage()
				},
				{
					label: t('evaluation_forms_themes'),
					route: EVALUATION_FORM_ROUTES.THEME,
					routesToActivate: [EVALUATION_FORM_ROUTES.THEME],
					...SETTINGS_BUILDER_PERMISSIONS.canViewEvaluationFormThemePage()
				}
			]
		},
		{
			label: t('inviews_targeted_profile'),
			route: ADMIN_SETTINGS_ROUTES.INVIEWS,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.INVIEWS],
			...ADMIN_SETTINGS_PERMISSIONS.canViewInviewsSettingsPage({
				user,
				websiteSettings
			})
		},
		{
			label: t('survey_builder'),
			routesToActivate: [
				ADMIN_SETTINGS_ROUTES.SURVEY_BUILDER,
				`${ADMIN_SETTINGS_ROUTES.SURVEY_BUILDER}/*`
			],
			...SETTINGS_BUILDER_PERMISSIONS.canViewSurveyBuilderPage(),
			subItems: [
				{
					label: t('survey_builder_list'),
					route: SURVEY_BUILDER_ROUTES.LIST,
					routesToActivate: [SURVEY_BUILDER_ROUTES.LIST],
					...SETTINGS_BUILDER_PERMISSIONS.canViewSurveyBuilderListPage()
				},
				{
					label: t('surveys_layouts'),
					route: SURVEY_BUILDER_ROUTES.LAYOUT,
					routesToActivate: [SURVEY_BUILDER_ROUTES.LAYOUT],
					...SETTINGS_BUILDER_PERMISSIONS.canViewSurveyBuilderLayoutPage()
				},
				{
					label: t('surveys_themes'),
					route: SURVEY_BUILDER_ROUTES.THEME,
					routesToActivate: [SURVEY_BUILDER_ROUTES.THEME],
					...SETTINGS_BUILDER_PERMISSIONS.canViewSurveyBuilderThemePage()
				}
			]
		},
		{
			label: t('visa_management'),
			route: ADMIN_SETTINGS_ROUTES.VISA_MANAGEMENT,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.VISA_MANAGEMENT],
			...ADMIN_SETTINGS_PERMISSIONS.canViewVisaManagementSettingsPage()
		},
		{
			label: t('reminders'),
			route: ADMIN_SETTINGS_ROUTES.REMINDERS,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.REMINDERS],
			...SETTINGS_NOTIFICATIONS_PERMISSIONS.canViewRemindersSettingsPage({
				user
			})
		},
		{
			label: t('extra_fields_menu_item'),
			route: ADMIN_SETTINGS_ROUTES.JOB_EXTRA_FIELDS,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.JOB_EXTRA_FIELDS],
			...ADMIN_SETTINGS_PERMISSIONS.canViewJobExtraFieldsSettingsPage()
		},
		{
			label: t('exportable_fields_menu_item'),
			routesToActivate: [
				ADMIN_SETTINGS_ROUTES.EXPORTABLE_FIELDS,
				`${ADMIN_SETTINGS_ROUTES.EXPORTABLE_FIELDS}/*`
			],
			...ADMIN_SETTINGS_PERMISSIONS.canViewExportableFieldsPage(),
			subItems: [
				{
					label: t('job-post_exportable_fields'),
					route: EXPORTABLE_FIELDS_ROUTES.JOB_POST,
					routesToActivate: [EXPORTABLE_FIELDS_ROUTES.JOB_POST],
					...ADMIN_SETTINGS_PERMISSIONS.canViewJobPostExportableFieldsPage()
				},
				{
					label: t('job-application_exportable_fields'),
					route: EXPORTABLE_FIELDS_ROUTES.JOB_APPLICATION,
					routesToActivate: [
						EXPORTABLE_FIELDS_ROUTES.JOB_APPLICATION
					],
					...ADMIN_SETTINGS_PERMISSIONS.canViewJobApplicationExportableFieldsPage()
				}
			]
		},
		{
			label: t('sorting_criteria'),
			route: ADMIN_SETTINGS_ROUTES.SORTING_CRITERIA,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.SORTING_CRITERIA],
			...ADMIN_SETTINGS_PERMISSIONS.canViewSortingCriteriaSettingsPage()
		},
		{
			label: t('dictionary'),
			route: ADMIN_SETTINGS_ROUTES.DICTIONARY,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.DICTIONARY],
			...ADMIN_SETTINGS_PERMISSIONS.canViewDictionarySettingsPage({
				user
			})
		},
		{
			label: t('assessment_builder'),
			route: ADMIN_SETTINGS_ROUTES.ASSESSMENT_BUILDER,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.ASSESSMENT_BUILDER],
			...SETTINGS_BUILDER_PERMISSIONS.canViewAssessmentBuilderPage()
		},
		{
			label: t('audit_log_settings'),
			route: ADMIN_SETTINGS_ROUTES.AUDIT_LOG,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.AUDIT_LOG],
			...ADMIN_SETTINGS_PERMISSIONS.canViewAuditLogSettingsPage({
				user
			})
		},
		{
			label: t('audit_log_security_settings'),
			route: ADMIN_SETTINGS_ROUTES.AUDIT_LOG_SECURITY,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.AUDIT_LOG_SECURITY],
			...ADMIN_SETTINGS_PERMISSIONS.canViewAuditSecuritySettingsPage({
				user
			})
		}
	];
};

export const getSettingsJobSeekerDropdownRoutes = ({
	t,
	websiteSettings,
	permissions
}: {
	t: ITranslateFunction;
	websiteSettings?: IWebsiteSettings;
	permissions: string[];
}): INavItem[] => [
	{
		label: t('sectors'),
		route: getRouteWithLocale({route: JOB_SEEKER_LOOKUPS_ROUTES.SECTORS}),
		routesToActivate: [JOB_SEEKER_LOOKUPS_ROUTES.SECTORS],
		...SETTINGS_LOOKUPS_CRUD_PERMISSIONS['sectors'].canViewLookupItem({
			userPermissions: permissions
		})
	},
	{
		label: t('functional_area'),
		route: getRouteWithLocale({
			route: JOB_SEEKER_LOOKUPS_ROUTES.FUNCTIONAL_AREAS
		}),
		routesToActivate: [JOB_SEEKER_LOOKUPS_ROUTES.FUNCTIONAL_AREAS],
		...SETTINGS_LOOKUPS_CRUD_PERMISSIONS[
			'functional-areas'
		].canViewLookupItem({
			userPermissions: permissions
		})
	},
	{
		label: t('countries_cities'),
		route: getRouteWithLocale({
			route: JOB_SEEKER_LOOKUPS_ROUTES.COUNTRIES_AND_CITIES
		}),
		routesToActivate: [JOB_SEEKER_LOOKUPS_ROUTES.COUNTRIES_AND_CITIES],
		...SETTINGS_LOOKUPS_CRUD_PERMISSIONS['countries'].canViewLookupItem({
			userPermissions: permissions
		})
	},
	{
		label: t('education_level'),
		route: getRouteWithLocale({
			route: JOB_SEEKER_LOOKUPS_ROUTES.EDUCATION_LEVELS
		}),
		routesToActivate: [JOB_SEEKER_LOOKUPS_ROUTES.EDUCATION_LEVELS],
		...SETTINGS_LOOKUPS_CRUD_PERMISSIONS[
			'educational-levels'
		].canViewLookupItem({
			userPermissions: permissions
		})
	},
	{
		label: t('universities'),
		route: getRouteWithLocale({
			route: JOB_SEEKER_LOOKUPS_ROUTES.UNIVERSITIES
		}),
		routesToActivate: [JOB_SEEKER_LOOKUPS_ROUTES.UNIVERSITIES],
		...SETTINGS_LOOKUPS_CRUD_PERMISSIONS['universities'].canViewLookupItem({
			userPermissions: permissions
		})
	},
	{
		label: t('study_major'),
		route: getRouteWithLocale({
			route: JOB_SEEKER_LOOKUPS_ROUTES.STUDY_MAJORS
		}),
		routesToActivate: [JOB_SEEKER_LOOKUPS_ROUTES.STUDY_MAJORS],
		...SETTINGS_LOOKUPS_CRUD_PERMISSIONS['study-majors'].canViewLookupItem({
			userPermissions: permissions
		})
	},
	{
		label: t('experience_level'),
		route: getRouteWithLocale({
			route: JOB_SEEKER_LOOKUPS_ROUTES.EXPERIENCE_LEVEL
		}),
		routesToActivate: [JOB_SEEKER_LOOKUPS_ROUTES.EXPERIENCE_LEVEL],
		...SETTINGS_LOOKUPS_CRUD_PERMISSIONS[
			'experience-levels'
		].canViewLookupItem({
			userPermissions: permissions
		})
	},
	{
		label: t('gender'),
		route: getRouteWithLocale({route: JOB_SEEKER_LOOKUPS_ROUTES.GENDERS}),
		routesToActivate: [JOB_SEEKER_LOOKUPS_ROUTES.GENDERS],
		...SETTINGS_LOOKUPS_CRUD_PERMISSIONS['genders'].canViewLookupItem({
			userPermissions: permissions
		})
	},
	{
		label: t('marital_status'),
		route: getRouteWithLocale({
			route: JOB_SEEKER_LOOKUPS_ROUTES.MARITAL_STATUS
		}),
		routesToActivate: [JOB_SEEKER_LOOKUPS_ROUTES.MARITAL_STATUS],
		...SETTINGS_LOOKUPS_CRUD_PERMISSIONS[
			'marital-statuses'
		].canViewLookupItem({
			userPermissions: permissions
		})
	},
	{
		label: t('visa_status'),
		route: getRouteWithLocale({
			route: JOB_SEEKER_LOOKUPS_ROUTES.VISA_STATUS
		}),
		routesToActivate: [JOB_SEEKER_LOOKUPS_ROUTES.VISA_STATUS],
		...SETTINGS_LOOKUPS_CRUD_PERMISSIONS['visa-statuses'].canViewLookupItem(
			{
				userPermissions: permissions
			}
		)
	},
	{
		label: t('skills'),
		route: getRouteWithLocale({route: JOB_SEEKER_LOOKUPS_ROUTES.SKILLS}),
		routesToActivate: [JOB_SEEKER_LOOKUPS_ROUTES.SKILLS],
		...SETTINGS_LOOKUPS_CRUD_PERMISSIONS['skills'].canViewLookupItem({
			userPermissions: permissions
		})
	},
	{
		label: t('languages'),
		route: getRouteWithLocale({route: JOB_SEEKER_LOOKUPS_ROUTES.LANGUAGES}),
		routesToActivate: [JOB_SEEKER_LOOKUPS_ROUTES.LANGUAGES],
		...SETTINGS_LOOKUPS_CRUD_PERMISSIONS['languages'].canViewLookupItem({
			userPermissions: permissions
		})
	},
	{
		label: t('hiring_sources'),
		route: getRouteWithLocale({
			route: JOB_SEEKER_LOOKUPS_ROUTES.HIRING_SOURCES
		}),
		routesToActivate: [JOB_SEEKER_LOOKUPS_ROUTES.HIRING_SOURCES],
		...SETTINGS_LOOKUPS_CRUD_PERMISSIONS[
			'hiring-sources'
		].canViewLookupItem({
			userPermissions: permissions
		})
	},
	{
		label: t('hiring_types'),
		route: getRouteWithLocale({
			route: JOB_SEEKER_LOOKUPS_ROUTES.HIRING_TYPES
		}),
		routesToActivate: [JOB_SEEKER_LOOKUPS_ROUTES.HIRING_TYPES],
		...SETTINGS_LOOKUPS_CRUD_PERMISSIONS['hiring-types'].canViewLookupItem({
			userPermissions: permissions
		})
	},
	{
		label: t('locations'),
		route: getRouteWithLocale({
			route: JOB_SEEKER_LOOKUPS_ROUTES.LOCATIONS
		}),
		routesToActivate: [JOB_SEEKER_LOOKUPS_ROUTES.LOCATIONS],
		...SETTINGS_LOOKUPS_CRUD_PERMISSIONS['locations'].canViewLookupItem({
			userPermissions: permissions
		})
	},
	{
		label: t('notice_periods'),
		route: getRouteWithLocale({
			route: JOB_SEEKER_LOOKUPS_ROUTES.NOTICE_PERIODS
		}),
		routesToActivate: [JOB_SEEKER_LOOKUPS_ROUTES.NOTICE_PERIODS],
		...SETTINGS_LOOKUPS_CRUD_PERMISSIONS[
			'notice-periods'
		].canViewLookupItem({
			userPermissions: permissions
		})
	},
	{
		label: t('expected_monthly_salary_percentage_ranges'),
		route: getRouteWithLocale({
			route: JOB_SEEKER_LOOKUPS_ROUTES.EXPECTED_SALARY_PERCENTAGE_RANGES
		}),
		routesToActivate: [
			JOB_SEEKER_LOOKUPS_ROUTES.EXPECTED_SALARY_PERCENTAGE_RANGES
		],
		...SETTINGS_LOOKUPS_CRUD_PERMISSIONS[
			'expected-salary-percentage-ranges'
		].canViewLookupItem({websiteSettings})
	}
];

export const getSettingsJobPostDropdownRoutes = ({
	t,
	websiteSettings,
	permissions
}: {
	t: ITranslateFunction;
	websiteSettings?: IWebsiteSettings;
	permissions: string[];
}): INavItem[] => [
	{
		label: t('company'),
		route: getRouteWithLocale({
			route: JOB_POST_LOOKUPS_ROUTES.COMPANIES
		}),
		routesToActivate: [JOB_POST_LOOKUPS_ROUTES.COMPANIES],
		...SETTINGS_LOOKUPS_PERMISSIONS.canViewCompaniesSettingsPage({
			websiteSettings
		})
	},
	{
		label: t('sectors'),
		route: getRouteWithLocale({route: JOB_POST_LOOKUPS_ROUTES.SECTORS}),
		routesToActivate: [JOB_POST_LOOKUPS_ROUTES.SECTORS],
		...SETTINGS_LOOKUPS_CRUD_PERMISSIONS['sectors'].canViewLookupItem({
			userPermissions: permissions
		})
	},
	{
		label: t('functional_area'),
		route: getRouteWithLocale({
			route: JOB_POST_LOOKUPS_ROUTES.FUNCTIONAL_AREAS
		}),
		routesToActivate: [JOB_POST_LOOKUPS_ROUTES.FUNCTIONAL_AREAS],
		...SETTINGS_LOOKUPS_CRUD_PERMISSIONS[
			'functional-areas'
		].canViewLookupItem({
			userPermissions: permissions
		})
	},
	{
		label: t('departments'),
		route: getRouteWithLocale({
			route: JOB_POST_LOOKUPS_ROUTES.DEPARTMENTS
		}),
		routesToActivate: [JOB_POST_LOOKUPS_ROUTES.DEPARTMENTS],
		...SETTINGS_LOOKUPS_CRUD_PERMISSIONS['departments'].canViewLookupItem({
			userPermissions: permissions
		})
	},
	{
		label: t('countries_cities'),
		route: getRouteWithLocale({
			route: JOB_POST_LOOKUPS_ROUTES.COUNTRIES_AND_CITIES
		}),
		routesToActivate: [JOB_POST_LOOKUPS_ROUTES.COUNTRIES_AND_CITIES],
		...SETTINGS_LOOKUPS_CRUD_PERMISSIONS['countries'].canViewLookupItem({
			userPermissions: permissions
		})
	},
	{
		label: t('education_level'),
		route: getRouteWithLocale({
			route: JOB_POST_LOOKUPS_ROUTES.EDUCATION_LEVELS
		}),
		routesToActivate: [JOB_POST_LOOKUPS_ROUTES.EDUCATION_LEVELS],
		...SETTINGS_LOOKUPS_CRUD_PERMISSIONS[
			'educational-levels'
		].canViewLookupItem({
			userPermissions: permissions
		})
	},
	{
		label: t('experience_level'),
		route: getRouteWithLocale({
			route: JOB_POST_LOOKUPS_ROUTES.EXPERIENCE_LEVEL
		}),
		routesToActivate: [JOB_POST_LOOKUPS_ROUTES.EXPERIENCE_LEVEL],
		...SETTINGS_LOOKUPS_CRUD_PERMISSIONS[
			'experience-levels'
		].canViewLookupItem({
			userPermissions: permissions
		})
	},
	{
		label: t('job_types'),
		route: getRouteWithLocale({
			route: JOB_POST_LOOKUPS_ROUTES.JOB_TYPES
		}),
		routesToActivate: [JOB_POST_LOOKUPS_ROUTES.JOB_TYPES],
		...SETTINGS_LOOKUPS_CRUD_PERMISSIONS['job-types'].canViewLookupItem({
			userPermissions: permissions
		})
	},
	{
		label: t('gender'),
		route: getRouteWithLocale({route: JOB_POST_LOOKUPS_ROUTES.GENDERS}),
		routesToActivate: [JOB_POST_LOOKUPS_ROUTES.GENDERS],
		...SETTINGS_LOOKUPS_CRUD_PERMISSIONS['genders'].canViewLookupItem({
			userPermissions: permissions
		})
	},
	{
		label: t('marital_status'),
		route: getRouteWithLocale({
			route: JOB_POST_LOOKUPS_ROUTES.MARITAL_STATUS
		}),
		routesToActivate: [JOB_POST_LOOKUPS_ROUTES.MARITAL_STATUS],
		...SETTINGS_LOOKUPS_CRUD_PERMISSIONS[
			'marital-statuses'
		].canViewLookupItem({
			userPermissions: permissions
		})
	},
	{
		label: t('visa_status'),
		route: getRouteWithLocale({
			route: JOB_POST_LOOKUPS_ROUTES.VISA_STATUS
		}),
		routesToActivate: [JOB_POST_LOOKUPS_ROUTES.VISA_STATUS],
		...SETTINGS_LOOKUPS_CRUD_PERMISSIONS['visa-statuses'].canViewLookupItem(
			{
				userPermissions: permissions
			}
		)
	},
	{
		label: t('skills'),
		route: getRouteWithLocale({route: JOB_POST_LOOKUPS_ROUTES.SKILLS}),
		routesToActivate: [JOB_POST_LOOKUPS_ROUTES.SKILLS],
		...SETTINGS_LOOKUPS_CRUD_PERMISSIONS['skills'].canViewLookupItem({
			userPermissions: permissions
		})
	},
	{
		label: t('languages'),
		route: getRouteWithLocale({route: JOB_POST_LOOKUPS_ROUTES.LANGUAGES}),
		routesToActivate: [JOB_POST_LOOKUPS_ROUTES.LANGUAGES],
		...SETTINGS_LOOKUPS_CRUD_PERMISSIONS['languages'].canViewLookupItem({
			userPermissions: permissions
		})
	},
	{
		label: t('benefits'),
		route: getRouteWithLocale({route: JOB_POST_LOOKUPS_ROUTES.BENEFITS}),
		routesToActivate: [JOB_POST_LOOKUPS_ROUTES.BENEFITS],
		...SETTINGS_LOOKUPS_CRUD_PERMISSIONS['benefits'].canViewLookupItem({
			userPermissions: permissions
		})
	},
	{
		label: t('certificates'),
		route: getRouteWithLocale({
			route: JOB_POST_LOOKUPS_ROUTES.CERTIFICATES
		}),
		routesToActivate: [JOB_POST_LOOKUPS_ROUTES.CERTIFICATES],
		...SETTINGS_LOOKUPS_CRUD_PERMISSIONS[
			'certifications'
		].canViewLookupItem({
			userPermissions: permissions
		})
	},
	{
		label: t('age_groups'),
		route: getRouteWithLocale({
			route: JOB_POST_LOOKUPS_ROUTES.AGE_GROUPS
		}),
		routesToActivate: [JOB_POST_LOOKUPS_ROUTES.AGE_GROUPS],
		...SETTINGS_LOOKUPS_CRUD_PERMISSIONS['age-groups'].canViewLookupItem({
			userPermissions: permissions
		})
	},
	{
		label: t('notice_periods'),
		route: getRouteWithLocale({
			route: JOB_POST_LOOKUPS_ROUTES.NOTICE_PERIODS
		}),
		routesToActivate: [JOB_POST_LOOKUPS_ROUTES.NOTICE_PERIODS],
		...SETTINGS_LOOKUPS_CRUD_PERMISSIONS[
			'notice-periods'
		].canViewLookupItem({
			userPermissions: permissions
		})
	},
	{
		label: t('hospitals'),
		route: getRouteWithLocale({
			route: JOB_POST_LOOKUPS_ROUTES.HOSPITALS
		}),
		routesToActivate: [JOB_POST_LOOKUPS_ROUTES.HOSPITALS],
		...SETTINGS_LOOKUPS_CRUD_PERMISSIONS['hospitals'].canViewLookupItem({
			userPermissions: permissions
		})
	},
	{
		label: t('contract_types'),
		route: getRouteWithLocale({
			route: JOB_POST_LOOKUPS_ROUTES.CONTRACT_TYPES
		}),
		routesToActivate: [JOB_POST_LOOKUPS_ROUTES.CONTRACT_TYPES],
		...SETTINGS_LOOKUPS_CRUD_PERMISSIONS[
			'contract-types'
		].canViewLookupItem({
			websiteSettings
		})
	},
	{
		label: t('contract_periods'),
		route: getRouteWithLocale({
			route: JOB_POST_LOOKUPS_ROUTES.CONTRACT_PERIODS
		}),
		routesToActivate: [JOB_POST_LOOKUPS_ROUTES.CONTRACT_PERIODS],
		...SETTINGS_LOOKUPS_CRUD_PERMISSIONS[
			'contract-periods'
		].canViewLookupItem({
			userPermissions: permissions
		})
	}
];

export const getSettingsMultiEmployerDropdownRoutes = ({
	t
}: {
	t: ITranslateFunction;
}): INavItem[] => [
	{
		label: t('company_sizes'),
		route: MULTI_EMPLOYER_LOOKUPS_ROUTES.COMPANY_SIZES,
		routesToActivate: [MULTI_EMPLOYER_LOOKUPS_ROUTES.COMPANY_SIZES],
		isVisible: true
	},
	{
		label: t('company_classifications'),
		route: MULTI_EMPLOYER_LOOKUPS_ROUTES.COMPANY_CLASSIFICATIONS,
		routesToActivate: [
			MULTI_EMPLOYER_LOOKUPS_ROUTES.COMPANY_CLASSIFICATIONS
		],
		isVisible: true
	},
	{
		label: t('company_types'),
		route: MULTI_EMPLOYER_LOOKUPS_ROUTES.COMPANY_TYPES,
		routesToActivate: [MULTI_EMPLOYER_LOOKUPS_ROUTES.COMPANY_TYPES],
		isVisible: true
	}
];
