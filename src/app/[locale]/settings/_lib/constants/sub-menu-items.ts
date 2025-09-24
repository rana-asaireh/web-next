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
	EXPORTABLE_FIELDS_ROUTES,
	THEME_SETTINGS_ROUTES
} from '@settings/_lib/constants/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {INavItem} from '@theme/_lib/components/kb-main-layout/models/kb-main-layout.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {IWebsiteSettings} from '../models/website-settings.interface';
import {ADMIN_SETTINGS_PERMISSIONS} from '../permissions/settings.permissions';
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

	return [
		{
			label: t('user_roles'),
			route: USERS_SETTINGS_ROUTES.USER_ROLES,
			routesToActivate: [USERS_SETTINGS_ROUTES.USER_ROLES],
			...ADMIN_SETTINGS_PERMISSIONS.isViewUserRolesSettingsPage()
		},
		{
			label: t('users'),
			routesToActivate: [
				USERS_SETTINGS_ROUTES.USERS,
				USERS_SETTINGS_ROUTES.GRANTED_USERS,
				USERS_SETTINGS_ROUTES.GROUP_USERS
			],
			requiredPermissions:
				ADMIN_SETTINGS_PERMISSIONS.isViewUserSettingsPage({
					user,
					websiteSettings
				}).requiredPermissions,
			...(ADMIN_SETTINGS_PERMISSIONS.isViewUserSettingsPage({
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
						...ADMIN_SETTINGS_PERMISSIONS.isViewGrantedUsersSettingsPage(
							{
								websiteSettings
							}
						)
					},
					{
						label: t('users_group'),
						route: USERS_SETTINGS_ROUTES.GROUP_USERS,
						routesToActivate: [],
						...ADMIN_SETTINGS_PERMISSIONS.isViewUserGroupsSettingsPage()
					}
				]
			})
		},
		{
			label: t('access_requests'),
			route: ADMIN_SETTINGS_ROUTES.ACCESS_REQUESTS,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.ACCESS_REQUESTS],
			...ADMIN_SETTINGS_PERMISSIONS.isViewAccessRequestSettingsPage({
				user,
				websiteSettings
			})
		},
		{
			label: t('hiring_programs'),
			route: ADMIN_SETTINGS_ROUTES.HIRING_PROGRAM,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.HIRING_PROGRAM],
			...ADMIN_SETTINGS_PERMISSIONS.isViewHiringProgramsSettingsPage({
				user,
				websiteSettings
			})
		},
		{
			label: t('organization_settings'),
			route: ADMIN_SETTINGS_ROUTES.ORG_STRUCTURE,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.ORG_STRUCTURE],
			...ADMIN_SETTINGS_PERMISSIONS.isViewOrganizationSettingsPage()
		},
		{
			label: t('dropdown_values'),
			routesToActivate: [
				DROPDOWN_VALUES_ROUTES.JOB_SEEKER,
				DROPDOWN_VALUES_ROUTES.JOB_POST,
				DROPDOWN_VALUES_ROUTES.INTERNAL_DATABASE,
				DROPDOWN_VALUES_ROUTES.MULTI_EMPLOYER
			],
			...ADMIN_SETTINGS_PERMISSIONS.isViewDropdownValuesPage({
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
					...ADMIN_SETTINGS_PERMISSIONS.isViewInternalDatabasePage({
						user,
						websiteSettings
					}),
					subItems: [
						...getSettingsInternalDatabaseDropdownRoutes({t})
					]
				},
				{
					label: t('multi_employer'),
					routesToActivate: [
						`${DROPDOWN_VALUES_ROUTES.MULTI_EMPLOYER}/*`
					],

					...ADMIN_SETTINGS_PERMISSIONS.isViewMultiEmployerSettingsPage(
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
			...ADMIN_SETTINGS_PERMISSIONS.isViewBannedCandidatesSettingsPage({
				websiteSettings
			})
		},
		{
			label: t('offer_settings'),
			routesToActivate: [
				ADMIN_SETTINGS_ROUTES.OFFER_SETTINGS,
				`${ADMIN_SETTINGS_ROUTES.OFFER_SETTINGS}/*`
			],
			...ADMIN_SETTINGS_PERMISSIONS.isViewOfferSettingsPage(),
			subItems: [
				{
					label: t('offer_letter'),
					route: OFFER_SETTINGS_ROUTES.OFFER_LETTER,
					routesToActivate: [OFFER_SETTINGS_ROUTES.OFFER_LETTER],
					...ADMIN_SETTINGS_PERMISSIONS.isViewOfferLetterSettingsPage()
				},
				{
					label: t('routing_docs'),
					route: OFFER_SETTINGS_ROUTES.ROUTING_DOCS,
					routesToActivate: [OFFER_SETTINGS_ROUTES.ROUTING_DOCS],
					...ADMIN_SETTINGS_PERMISSIONS.isViewRoutingDocsSettingsPage(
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
					...ADMIN_SETTINGS_PERMISSIONS.isViewOfferRequisitionSettingsPage()
				},
				{
					label: t('salary_scale'),
					route: OFFER_SETTINGS_ROUTES.SALARY_SCALE,
					routesToActivate: [
						OFFER_SETTINGS_ROUTES.SALARY_SCALE,
						`${OFFER_SETTINGS_ROUTES.SALARY_SCALE}/*`
					],
					...ADMIN_SETTINGS_PERMISSIONS.isViewSalaryScaleSettingsPage(),
					subItems: [
						{
							label: t('salary_scale_structure'),
							route: OFFER_SETTINGS_ROUTES.SALARY_SCALE_STRUCTURE,
							routesToActivate: [
								OFFER_SETTINGS_ROUTES.SALARY_SCALE_STRUCTURE
							],
							...ADMIN_SETTINGS_PERMISSIONS.isViewSalaryScaleStructureSettingsPage()
						},
						{
							label: t('salary_range'),
							route: OFFER_SETTINGS_ROUTES.SALARY_RANGE,
							routesToActivate: [
								OFFER_SETTINGS_ROUTES.SALARY_RANGE
							],
							...ADMIN_SETTINGS_PERMISSIONS.isViewSalaryRangeSettingsPage()
						},
						{
							label: t('benefits_and_deductions'),
							route: OFFER_SETTINGS_ROUTES.BENEFITS,
							routesToActivate: [OFFER_SETTINGS_ROUTES.BENEFITS],
							...ADMIN_SETTINGS_PERMISSIONS.isViewSalaryBenefitsSettingsPage()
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
			...ADMIN_SETTINGS_PERMISSIONS.isViewInterviewSettingsPage(),
			subItems: [
				{
					label: t('interview_fields'),
					route: EXTRA_FIELDS_ROUTES.INTERVIEW_FORM,
					routesToActivate: [EXTRA_FIELDS_ROUTES.INTERVIEW_FORM],
					...ADMIN_SETTINGS_PERMISSIONS.isViewInterviewFieldSettingsPage()
				},
				{
					label: t('face_to_face_interview'),
					route: EXTRA_FIELDS_ROUTES.FACE_TO_FACE_INTERVIEW,
					routesToActivate: [
						EXTRA_FIELDS_ROUTES.FACE_TO_FACE_INTERVIEW
					],
					...ADMIN_SETTINGS_PERMISSIONS.isViewInterviewFaceToFaceSettingsPage()
				}
			]
		},
		{
			label: t('job_vacancy'),
			route: ADMIN_SETTINGS_ROUTES.JOB_VACANCY_REQUISITION,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.JOB_VACANCY_REQUISITION],
			...ADMIN_SETTINGS_PERMISSIONS.isViewJobVacancySettingsPage({
				user,
				websiteSettings
			})
		},
		{
			label: t('alert_templates'),
			route: ADMIN_SETTINGS_ROUTES.ALERT_TEMPLATES,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.ALERT_TEMPLATES],
			...ADMIN_SETTINGS_PERMISSIONS.isViewAlertTemplatesSettingsPage({
				user
			})
		},
		{
			label: t('job_templates'),
			route: ADMIN_SETTINGS_ROUTES.JOB_TEMPLATES,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.JOB_TEMPLATES],
			...ADMIN_SETTINGS_PERMISSIONS.isViewJobTemplatesSettingsPage({
				user
			})
		},
		{
			label: t('dynamic_documents'),
			route: ADMIN_SETTINGS_ROUTES.DYNAMIC_DOCUMENTS,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.DYNAMIC_DOCUMENTS],
			...ADMIN_SETTINGS_PERMISSIONS.isViewDynamicDocumentsSettingsPage()
		},
		{
			label: t('stages_builder'),
			route: ADMIN_SETTINGS_ROUTES.STAGES_BUILDER,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.STAGES_BUILDER],
			...ADMIN_SETTINGS_PERMISSIONS.isViewStagesBuilderSettingsPage({
				user
			})
		},
		{
			label: t('branding_theme'),
			route: getRouteWithLocale({
				route: THEME_SETTINGS_ROUTES.LOGO_AND_THEME
			}),
			routesToActivate: [
				THEME_SETTINGS_ROUTES.LOGO_AND_THEME,
				THEME_SETTINGS_ROUTES.WEBSITE_SOCIAL_MEDIA
			],
			...ADMIN_SETTINGS_PERMISSIONS.isViewBrandingSettingsPage({
				user
			})
		},
		{
			label: t('questions_builder'),
			route: ADMIN_SETTINGS_ROUTES.JOB_QUESTION_BUILDER,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.JOB_QUESTION_BUILDER],
			...ADMIN_SETTINGS_PERMISSIONS.isViewQuestionsBuilderPage()
		},
		{
			label: t('evaluation_forms_new'),
			routesToActivate: [
				ADMIN_SETTINGS_ROUTES.EVALUATION_FORM,
				`${ADMIN_SETTINGS_ROUTES.EVALUATION_FORM}/*`
			],
			...ADMIN_SETTINGS_PERMISSIONS.isViewEvaluationFormsPage(),
			subItems: [
				{
					label: t('evaluation_forms_list'),
					route: EVALUATION_FORM_ROUTES.LIST,
					routesToActivate: [EVALUATION_FORM_ROUTES.LIST],
					...ADMIN_SETTINGS_PERMISSIONS.isViewEvaluationFormsPage()
				},
				{
					label: t('evaluation_forms_layouts'),
					route: EVALUATION_FORM_ROUTES.LAYOUT,
					routesToActivate: [EVALUATION_FORM_ROUTES.LAYOUT],
					...ADMIN_SETTINGS_PERMISSIONS.isViewEvaluationFormLayoutsPage()
				},
				{
					label: t('evaluation_forms_themes'),
					route: EVALUATION_FORM_ROUTES.THEME,
					routesToActivate: [EVALUATION_FORM_ROUTES.THEME],
					...ADMIN_SETTINGS_PERMISSIONS.isViewEvaluationFormThemePage()
				}
			]
		},
		{
			label: t('inviews_targeted_profile'),
			route: ADMIN_SETTINGS_ROUTES.INVIEWS,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.INVIEWS],
			...ADMIN_SETTINGS_PERMISSIONS.isViewInviewsSettingsPage({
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
			...ADMIN_SETTINGS_PERMISSIONS.isViewSurveyBuilderPage(),
			subItems: [
				{
					label: t('survey_builder_list'),
					route: SURVEY_BUILDER_ROUTES.LIST,
					routesToActivate: [SURVEY_BUILDER_ROUTES.LIST],
					...ADMIN_SETTINGS_PERMISSIONS.isViewSurveyBuilderListPage()
				},
				{
					label: t('surveys_layouts'),
					route: SURVEY_BUILDER_ROUTES.LAYOUT,
					routesToActivate: [SURVEY_BUILDER_ROUTES.LAYOUT],
					...ADMIN_SETTINGS_PERMISSIONS.isViewSurveyBuilderLayoutPage()
				},
				{
					label: t('surveys_themes'),
					route: SURVEY_BUILDER_ROUTES.THEME,
					routesToActivate: [SURVEY_BUILDER_ROUTES.THEME],
					...ADMIN_SETTINGS_PERMISSIONS.isViewSurveyBuilderThemePage()
				}
			]
		},
		{
			label: t('visa_management'),
			route: ADMIN_SETTINGS_ROUTES.VISA_MANAGEMENT,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.VISA_MANAGEMENT],
			...ADMIN_SETTINGS_PERMISSIONS.isViewVisaManagementSettingsPage()
		},
		{
			label: t('reminders'),
			route: ADMIN_SETTINGS_ROUTES.REMINDERS,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.REMINDERS],
			...ADMIN_SETTINGS_PERMISSIONS.isViewRemindersSettingsPage({
				user
			})
		},
		{
			label: t('extra_fields_menu_item'),
			route: ADMIN_SETTINGS_ROUTES.JOB_EXTRA_FIELDS,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.JOB_EXTRA_FIELDS],
			...ADMIN_SETTINGS_PERMISSIONS.isViewJobExtraFieldsSettingsPage()
		},
		{
			label: t('exportable_fields_menu_item'),
			routesToActivate: [
				ADMIN_SETTINGS_ROUTES.EXPORTABLE_FIELDS,
				`${ADMIN_SETTINGS_ROUTES.EXPORTABLE_FIELDS}/*`
			],
			...ADMIN_SETTINGS_PERMISSIONS.isViewExportableFieldsPage(),
			subItems: [
				{
					label: t('job-post_exportable_fields'),
					route: EXPORTABLE_FIELDS_ROUTES.JOB_POST,
					routesToActivate: [EXPORTABLE_FIELDS_ROUTES.JOB_POST],
					...ADMIN_SETTINGS_PERMISSIONS.isViewJobPostExportableFieldsPage()
				},
				{
					label: t('job-application_exportable_fields'),
					route: EXPORTABLE_FIELDS_ROUTES.JOB_APPLICATION,
					routesToActivate: [
						EXPORTABLE_FIELDS_ROUTES.JOB_APPLICATION
					],
					...ADMIN_SETTINGS_PERMISSIONS.isViewJobApplicationExportableFieldsPage()
				}
			]
		},
		{
			label: t('sorting_criteria'),
			route: ADMIN_SETTINGS_ROUTES.SORTING_CRITERIA,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.SORTING_CRITERIA],
			...ADMIN_SETTINGS_PERMISSIONS.isViewSortingCriteriaSettingsPage()
		},
		{
			label: t('dictionary'),
			route: ADMIN_SETTINGS_ROUTES.DICTIONARY,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.DICTIONARY],
			...ADMIN_SETTINGS_PERMISSIONS.isViewDictionarySettingsPage({
				user
			})
		},
		{
			label: t('assessment_builder'),
			route: ADMIN_SETTINGS_ROUTES.ASSESSMENT_BUILDER,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.ASSESSMENT_BUILDER],
			...ADMIN_SETTINGS_PERMISSIONS.isViewAssessmentBuilderPage()
		},
		{
			label: t('audit_log_settings'),
			route: ADMIN_SETTINGS_ROUTES.AUDIT_LOG,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.AUDIT_LOG],
			...ADMIN_SETTINGS_PERMISSIONS.isViewAuditLogSettingsPage({
				user
			})
		},
		{
			label: t('audit_log_security_settings'),
			route: ADMIN_SETTINGS_ROUTES.AUDIT_LOG_SECURITY,
			routesToActivate: [ADMIN_SETTINGS_ROUTES.AUDIT_LOG_SECURITY],
			...ADMIN_SETTINGS_PERMISSIONS.isViewAuditSecuritySettingsPage({
				user
			})
		}
	];
};

export const getSettingsJobSeekerDropdownRoutes = ({
	t,
	websiteSettings
}: {
	t: ITranslateFunction;
	websiteSettings?: IWebsiteSettings;
}): INavItem[] => [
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
		...ADMIN_SETTINGS_PERMISSIONS.isViewExpectedMonthlySalarySettingsPage({
			websiteSettings
		})
	}
];

export const getSettingsJobPostDropdownRoutes = ({
	t,
	websiteSettings
}: {
	t: ITranslateFunction;
	websiteSettings?: IWebsiteSettings;
}): INavItem[] => [
	{
		label: t('company'),
		route: JOB_POST_DROPDOWN_ROUTES.COMPANIES,
		routesToActivate: [JOB_POST_DROPDOWN_ROUTES.COMPANIES],
		...ADMIN_SETTINGS_PERMISSIONS.isViewCompaniesSettingsPage({
			websiteSettings
		})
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
		...ADMIN_SETTINGS_PERMISSIONS.isViewContractTypeSettingsPage({
			websiteSettings
		})
	},
	{
		label: t('contract_periods'),
		route: JOB_POST_DROPDOWN_ROUTES.CONTRACT_PERIODS,
		routesToActivate: [JOB_POST_DROPDOWN_ROUTES.CONTRACT_PERIODS],
		isVisible: true
	}
];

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
