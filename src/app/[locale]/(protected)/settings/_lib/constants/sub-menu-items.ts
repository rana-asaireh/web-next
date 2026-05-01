/* eslint-disable max-lines */

import {
	USERS_SETTINGS_ROUTES,
	ADMIN_SETTINGS_ROUTES,
	OFFER_SETTINGS_ROUTES,
	EVALUATION_FORM_ROUTES,
	EXPORTABLE_FIELDS_ROUTES,
	SETTINGS_ROUTES,
	THEME_SETTINGS_ROUTES,
	ASSESSMENT_BUILDER_ROUTES,
	INTERVIEW_SETTINGS_FACE_TO_FACE_INTERVIEW_ROUTES,
	INTERVIEW_SETTINGS_CUSTOMIZING_FIELDS_ROUTES,
	JOB_VACANCY_REQUISITION_ROUTES,
	VISA_MANAGEMENT_SETTINGS_ROUTES,
	QUESTION_BUILDER_ROUTES,
	JOB_EXTRA_FIELDS_ROUTES,
	SETTINGS_SURVEY_BUILDER_ROUTES,
	ORG_STRUCTURE_SETTINGS_ROUTES,
	HIRING_PROGRAM_ROUTES,
	SETTINGS_EVALUATION_FORM_ROUTES,
	INVIEWS_SETTINGS_ROUTES,
	BENEFITS_AND_DEDUCTIONS_ROUTES,
	PAYMENT_GATEWAY_ROUTES
} from '@settings/_lib/constants/routes.constants';
import {SETTINGS_STAGES_ROUTES} from '@settings/_lib/constants/routes.constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {INavItem} from '@theme/_lib/components/kb-main-layout/models/kb-main-layout.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {IWebsiteSettings} from '../models/website-settings.interface';
import {ADMIN_SETTINGS_PERMISSIONS} from '../permissions/settings.permissions';
import {SETTINGS_USERS_PERMISSIONS} from '../permissions/settings.users.permissions';
import {SETTINGS_INTERVIEWS_PERMISSIONS} from '../permissions/settings.interivews.permissions';
import {SETTINGS_OFFERS_PERMISSIONS} from '../permissions/settings.offers.permissions';
import {SETTINGS_STAGES_PERMISSIONS} from '@settings/_lib/permissions/settings.stages.permissions';
import {SETTINGS_NOTIFICATIONS_PERMISSIONS} from '../permissions/settings.notifications.permissions';
import {SETTINGS_HIRING_PROGRAM_PERMISSIONS} from '../permissions/settings.hiring-program.permissions';
import {SETTINGS_LOOKUPS_PERMISSIONS} from '../permissions/settings.lookups.permissions';
import {SETTINGS_ORGANIZATIONS_PERMISSIONS} from '../permissions/settings.organizations.permissions';
import {SETTINGS_BUILDER_PERMISSIONS} from '../permissions/settings.builder.permissions';
import {SETTINGS_REMINDERS_PERMISSIONS} from '@settings/_lib/permissions/settings.reminders.permissions';
import {BRANDING_THEME_PERMISSIONS} from '../permissions/settings.branding-theme.permissions';
import {
	JOB_POST_LOOKUPS_ROUTES,
	JOB_SEEKER_LOOKUPS_ROUTES,
	LOOKUPS_VALUES_ROUTES,
	MULTI_EMPLOYER_LOOKUPS_ROUTES
} from './lookups.routes.contstants';
import {VISA_MANAGEMENT_PERMISSIONS} from '../permissions/settings.visa-management.permissions';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {USERS_GROUP_PERMISSIONS} from '../permissions/settings.users-group.permissions';
import {INTERVIEW_SETTINGS_FACE_TO_FACE_INTERVIEW_PERMISSIONS} from '../permissions/settings.face-to-face-interview.permissions';
import {INTERVIEW_SETTINGS_CUSTOMIZING_FIELDS_PERMISSIONS} from '../permissions/settings.interview-extra-fields.permissions';
import {SETTINGS_PAYMENT_GATEWAY_PERMISSIONS} from '@settings/_lib/permissions/settings.payment-gateway.permissions';
import {SETTINGS_SORTING_CRITERIA_PERMISSIONS} from '@settings/_lib/permissions/settings.sorting-criteria.permissions';
import {SETTINGS_ASSESSMENT_BUILDER_PERMISSIONS} from '../permissions/settings.assessment-builder.permissions';
import {QUESTIONS_BUILDER_PERMISSIONS} from '@settings/_lib/permissions/settings.questions-builder.permssions';
import {JOB_POST_EXTRA_FIELDS_PERMISSIONS} from '@settings/_lib/permissions/settings.job-post-extra-fields.permissions';
import {SETTINGS_DYNAMIC_DOCUMENTS_PERMISSIONS} from '@settings/_lib/permissions/settings.dynamic-documents.permissions';
import {SETTINGS_EVALUATION_FORM_PERMISSIONS} from '@settings/_lib/permissions/settings.evaluation-form.permissions';
import {COMPANIES_ROUTES} from '@company/_lib/constants/routes.constants';
import {COMPANIES_PERMISSIONS} from '@company/_lib/permissions/company.permissions';
import {BENEFITS_AND_DEDUCTIONS_PERMISSIONS} from '@settings/_lib/permissions/settings.benefits-and-deductions.permissions';
import {USER_JOB_TEMPLATE_PERMISSIONS} from '@jobs/_lib/permissions/jobs.job-templete.permissions';
import {ALERT_TEMPLATES_ROUTES} from './alert-templates.constant';
import {JOB_TEMPLATES_ROUTES} from '@jobs/_lib/constants/routes.constants';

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
			label: t('users'),
			routesToActivate: [USERS_SETTINGS_ROUTES.GRANTED_USERS, USERS_SETTINGS_ROUTES.USERS_GROUP],
			requiredPermissions: SETTINGS_USERS_PERMISSIONS.canViewUserSettingsList({user, websiteSettings})
				.requiredPermissions,
			...(SETTINGS_USERS_PERMISSIONS.canViewUserSettingsList({
				user,
				websiteSettings
			}).isVisible && {
				subItems: [
					{
						label: t('users'),
						route: getRouteWithLocale({
							route: USERS_SETTINGS_ROUTES.USERS_LIST
						}),
						routesToActivate: [USERS_SETTINGS_ROUTES.USERS_LIST],
						...SETTINGS_USERS_PERMISSIONS.canViewUserSettingsPage()
					},
					{
						label: t('user_roles'),
						route: getRouteWithLocale({
							route: SETTINGS_ROUTES.USER_ROLES
						}),
						routesToActivate: [
							SETTINGS_ROUTES.USER_ROLES,
							SETTINGS_ROUTES.USER_ROLES_CREATE,
							SETTINGS_ROUTES.USER_ROLES_UPDATE
						],
						...SETTINGS_USERS_PERMISSIONS.canViewUserRolesSettingsPage()
					},
					{
						label: t('granted_delegation'),
						route: getRouteWithLocale({
							route: USERS_SETTINGS_ROUTES.GRANTED_USERS
						}),
						routesToActivate: [USERS_SETTINGS_ROUTES.GRANTED_USERS],
						...SETTINGS_USERS_PERMISSIONS.canViewGrantedUsersSettingsPage({
							user,
							websiteSettings
						})
					},
					{
						label: t('users_group'),
						route: getRouteWithLocale({
							route: USERS_SETTINGS_ROUTES.USERS_GROUP
						}),
						routesToActivate: [USERS_SETTINGS_ROUTES.USERS_GROUP],
						...USERS_GROUP_PERMISSIONS.canViewUsersGroupSettings({
							user
						})
					}
				]
			})
		},
		{
			label: t('companies'),
			route: getRouteWithLocale({
				route: COMPANIES_ROUTES.COMPANIES_LIST
			}),
			routesToActivate: [COMPANIES_ROUTES.COMPANIES_LIST],
			...COMPANIES_PERMISSIONS.canViewCompaniesList({user, websiteSettings})
		},
		{
			label: t('access_requests'),
			route: getRouteWithLocale({
				route: ADMIN_SETTINGS_ROUTES.ACCESS_REQUESTS
			}),
			routesToActivate: [ADMIN_SETTINGS_ROUTES.ACCESS_REQUESTS],
			...ADMIN_SETTINGS_PERMISSIONS.canViewAccessRequestSettingsPage({
				user,
				websiteSettings
			})
		},
		{
			label: t('hiring_programs'),
			route: getRouteWithLocale({route: HIRING_PROGRAM_ROUTES.LIST}),
			routesToActivate: [HIRING_PROGRAM_ROUTES.LIST, HIRING_PROGRAM_ROUTES.CREATE, HIRING_PROGRAM_ROUTES.UPDATE],
			isVisible: SETTINGS_HIRING_PROGRAM_PERMISSIONS.canViewHiringProgramSettingsPage({
				user,
				websiteSettings
			}).isVisible!
		},
		{
			label: t('payment_gateway'),
			route: getRouteWithLocale({route: PAYMENT_GATEWAY_ROUTES.MOYASAR}),
			routesToActivate: [PAYMENT_GATEWAY_ROUTES.MOYASAR],
			...SETTINGS_PAYMENT_GATEWAY_PERMISSIONS.canViewPaymentGatewayMoyasarPage({user, websiteSettings})
		},
		{
			label: t('organization_settings'),
			route: getRouteWithLocale({route: ORG_STRUCTURE_SETTINGS_ROUTES.ORG_STRUCTURE}),
			routesToActivate: [
				ORG_STRUCTURE_SETTINGS_ROUTES.ORG_STRUCTURE,
				ORG_STRUCTURE_SETTINGS_ROUTES.CREATE_ORG_STRUCTURE,
				ORG_STRUCTURE_SETTINGS_ROUTES.ORG_STRUCTURE_UNITS_UPDATE,
				ORG_STRUCTURE_SETTINGS_ROUTES.ORG_STRUCTURE_UPDATE
			],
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
					requiredPermissions: [USER_PERMISSIONS.DROPDOWN_VALUES_LIST],
					subItems: [
						...getSettingsJobSeekerDropdownRoutes({
							t,
							websiteSettings
						})
					]
				},
				{
					label: t('job_post'),
					routesToActivate: [`${LOOKUPS_VALUES_ROUTES.JOB_POST}/*`],
					requiredPermissions: [USER_PERMISSIONS.DROPDOWN_VALUES_LIST],
					subItems: [
						...getSettingsJobPostDropdownRoutes({
							t,
							websiteSettings
						})
					]
				},
				{
					label: t('multi_employer'),
					routesToActivate: [`${LOOKUPS_VALUES_ROUTES.MULTI_EMPLOYER}/*`],

					...SETTINGS_LOOKUPS_PERMISSIONS.canViewMultiEmployerSettingsPage({
						user
					}),
					subItems: [...getSettingsMultiEmployerDropdownRoutes({t})]
				}
			]
		},
		{
			label: t('banned_candidates'),
			route: getRouteWithLocale({
				route: ADMIN_SETTINGS_ROUTES.BANNED_CANDIDATES
			}),
			routesToActivate: [ADMIN_SETTINGS_ROUTES.BANNED_CANDIDATES],
			...ADMIN_SETTINGS_PERMISSIONS.canViewBannedCandidatesSettingsPage({
				user,
				websiteSettings
			})
		},
		{
			label: t('offer_settings'),
			routesToActivate: [
				ADMIN_SETTINGS_ROUTES.OFFER_SETTINGS,
				`${ADMIN_SETTINGS_ROUTES.OFFER_SETTINGS}/*`,
				OFFER_SETTINGS_ROUTES.ROUTING_DOCS_LIST,
				OFFER_SETTINGS_ROUTES.ROUTING_DOCS_CREATE,
				OFFER_SETTINGS_ROUTES.ROUTING_DOCS_UPDATE,
				OFFER_SETTINGS_ROUTES.SALARY_SCALE,
				OFFER_SETTINGS_ROUTES.SALARY_RANGE,
				OFFER_SETTINGS_ROUTES.OFFER_LETTERS_LIST,
				OFFER_SETTINGS_ROUTES.OFFER_LETTERS_CREATE,
				OFFER_SETTINGS_ROUTES.OFFER_LETTERS_UPDATE
			],
			...SETTINGS_OFFERS_PERMISSIONS.canViewOfferSettingsPage(),
			subItems: [
				{
					label: t('offer_letter'),
					route: getRouteWithLocale({route: OFFER_SETTINGS_ROUTES.OFFER_LETTERS_LIST}),
					routesToActivate: [
						OFFER_SETTINGS_ROUTES.OFFER_LETTERS_LIST,
						OFFER_SETTINGS_ROUTES.OFFER_LETTERS_CREATE,
						OFFER_SETTINGS_ROUTES.OFFER_LETTERS_UPDATE
					],
					...SETTINGS_OFFERS_PERMISSIONS.canViewOfferLetterSettingsPage({user})
				},
				{
					label: t('routing_docs'),
					route: getRouteWithLocale({
						route: OFFER_SETTINGS_ROUTES.ROUTING_DOCS_LIST
					}),
					routesToActivate: [
						OFFER_SETTINGS_ROUTES.ROUTING_DOCS_LIST,
						OFFER_SETTINGS_ROUTES.ROUTING_DOCS_CREATE,
						OFFER_SETTINGS_ROUTES.ROUTING_DOCS_UPDATE
					],
					...SETTINGS_OFFERS_PERMISSIONS.canViewRoutingDocsSettingsPage({
						user,
						websiteSettings
					})
				},
				{
					label: t('offer_requisition_settings'),
					route: getRouteWithLocale({route: OFFER_SETTINGS_ROUTES.OFFER_REQUISITION}),
					routesToActivate: [OFFER_SETTINGS_ROUTES.OFFER_REQUISITION],
					...SETTINGS_OFFERS_PERMISSIONS.canViewOfferRequisitionSettingsPage()
				},
				{
					label: t('salary_scale'),
					route: OFFER_SETTINGS_ROUTES.SALARY_SCALE,
					routesToActivate: [
						OFFER_SETTINGS_ROUTES.SALARY_SCALE,
						`${OFFER_SETTINGS_ROUTES.SALARY_SCALE}/*`,
						OFFER_SETTINGS_ROUTES.SALARY_RANGE,
						OFFER_SETTINGS_ROUTES.SALARY_SCALE_UNITS,
						OFFER_SETTINGS_ROUTES.SALARY_SCALE_STRUCTURE
					],
					...ADMIN_SETTINGS_PERMISSIONS.canViewSalaryScaleSettingsPage(),
					subItems: [
						{
							label: t('salary_scale_structure'),
							routesToActivate: [
								OFFER_SETTINGS_ROUTES.SALARY_SCALE_UNITS,
								OFFER_SETTINGS_ROUTES.SALARY_SCALE_STRUCTURE
							],
							route: getRouteWithLocale({
								route: OFFER_SETTINGS_ROUTES.SALARY_SCALE_STRUCTURE
							}),
							...SETTINGS_OFFERS_PERMISSIONS.canViewSalaryScaleStructurePage()
						},
						{
							label: t('salary_range'),
							route: getRouteWithLocale({route: OFFER_SETTINGS_ROUTES.SALARY_RANGE}),
							routesToActivate: [OFFER_SETTINGS_ROUTES.SALARY_RANGE],
							...SETTINGS_OFFERS_PERMISSIONS.canViewSalaryRangeSettingsPage()
						},
						{
							label: t('benefits_and_deductions'),
							route: getRouteWithLocale({route: BENEFITS_AND_DEDUCTIONS_ROUTES.LIST}),
							routesToActivate: [
								BENEFITS_AND_DEDUCTIONS_ROUTES.LIST,
								BENEFITS_AND_DEDUCTIONS_ROUTES.CREATE,
								BENEFITS_AND_DEDUCTIONS_ROUTES.UPDATE
							],
							...BENEFITS_AND_DEDUCTIONS_PERMISSIONS.canViewBenefitsAndDeductionsListPage({user})
						}
					]
				}
			]
		},
		{
			label: t('interview_settings'),
			routesToActivate: [
				INTERVIEW_SETTINGS_CUSTOMIZING_FIELDS_ROUTES.LIST_INTERVIEW_EXTRA_FIELDS,
				INTERVIEW_SETTINGS_FACE_TO_FACE_INTERVIEW_ROUTES.LIST
			],
			...SETTINGS_INTERVIEWS_PERMISSIONS.canViewInterviewSettingsPage(),
			subItems: [
				{
					label: t('interview_fields'),
					route: getRouteWithLocale({
						route: INTERVIEW_SETTINGS_CUSTOMIZING_FIELDS_ROUTES.LIST_INTERVIEW_EXTRA_FIELDS
					}),
					routesToActivate: [
						INTERVIEW_SETTINGS_CUSTOMIZING_FIELDS_ROUTES.LIST_INTERVIEW_EXTRA_FIELDS,
						INTERVIEW_SETTINGS_CUSTOMIZING_FIELDS_ROUTES.CREATE_INTERVIEW_EXTRA_FIELDS,
						INTERVIEW_SETTINGS_CUSTOMIZING_FIELDS_ROUTES.UPDATE_INTERVIEW_EXTRA_FIELDS
					],
					...INTERVIEW_SETTINGS_CUSTOMIZING_FIELDS_PERMISSIONS.canViewInterviewSettingsCustomizingFieldsList()
				},
				{
					label: t('face_to_face_interview'),
					route: getRouteWithLocale({
						route: INTERVIEW_SETTINGS_FACE_TO_FACE_INTERVIEW_ROUTES.LIST
					}),
					routesToActivate: [
						INTERVIEW_SETTINGS_FACE_TO_FACE_INTERVIEW_ROUTES.LIST,
						INTERVIEW_SETTINGS_FACE_TO_FACE_INTERVIEW_ROUTES.CREATE,
						INTERVIEW_SETTINGS_FACE_TO_FACE_INTERVIEW_ROUTES.UPDATE
					],
					...INTERVIEW_SETTINGS_FACE_TO_FACE_INTERVIEW_PERMISSIONS.canViewFaceToFaceInterviewList()
				}
			]
		},
		{
			label: t('job_vacancy'),
			route: getRouteWithLocale({
				route: JOB_VACANCY_REQUISITION_ROUTES.JOB_VACANCY_REQUISITION
			}),
			routesToActivate: [JOB_VACANCY_REQUISITION_ROUTES.JOB_VACANCY_REQUISITION],
			...ADMIN_SETTINGS_PERMISSIONS.canViewJobVacancySettingsPage({
				user,
				websiteSettings
			})
		},
		{
			label: t('alert_templates'),
			route: getRouteWithLocale({route: ALERT_TEMPLATES_ROUTES.ALERT_TEMPLATES}),
			routesToActivate: [ALERT_TEMPLATES_ROUTES.ALERT_TEMPLATES],
			...SETTINGS_NOTIFICATIONS_PERMISSIONS.canViewAlertTemplatesSettingsPage({
				user
			})
		},
		{
			label: t('job_templates'),
			route: getRouteWithLocale({route: JOB_TEMPLATES_ROUTES.JOB_TEMPLATES}),
			routesToActivate: [
				JOB_TEMPLATES_ROUTES.JOB_TEMPLATES,
				JOB_TEMPLATES_ROUTES.JOB_TEMPLATES_CREATE,
				JOB_TEMPLATES_ROUTES.JOB_TEMPLATES_UPDATE
			],
			...USER_JOB_TEMPLATE_PERMISSIONS.canViewJobTemplatesPage({
				user
			})
		},
		{
			label: t('dynamic_documents'),
			route: getRouteWithLocale({
				route: ADMIN_SETTINGS_ROUTES.DYNAMIC_DOCUMENTS_LIST
			}),
			routesToActivate: [
				ADMIN_SETTINGS_ROUTES.DYNAMIC_DOCUMENTS_LIST,
				ADMIN_SETTINGS_ROUTES.DYNAMIC_DOCUMENTS_CREATE,
				ADMIN_SETTINGS_ROUTES.DYNAMIC_DOCUMENTS_UPDATE
			],
			...SETTINGS_DYNAMIC_DOCUMENTS_PERMISSIONS.canViewDynamicDocumentsSettingsPage()
		},
		{
			label: t('stages_builder'),
			route: getRouteWithLocale({route: SETTINGS_STAGES_ROUTES.STAGES_SETTINGS_ENTRY(websiteSettings)}),
			routesToActivate: [
				SETTINGS_STAGES_ROUTES.STAGE_TEMPLATES_LIST,
				SETTINGS_STAGES_ROUTES.STAGES_LIST,
				SETTINGS_STAGES_ROUTES.STAGE_TEMPLATE_UPDATE_ROUTE
			],
			...SETTINGS_STAGES_PERMISSIONS.canViewStagesSettingsMenu({
				user
			})
		},
		{
			label: t('branding_theme'),
			route: getRouteWithLocale({
				route: THEME_SETTINGS_ROUTES.LOGO_AND_THEME
			}),
			routesToActivate: [THEME_SETTINGS_ROUTES.LOGO_AND_THEME, THEME_SETTINGS_ROUTES.WEBSITE_SOCIAL_MEDIA],
			...BRANDING_THEME_PERMISSIONS.canViewBrandingThemePage({
				user
			})
		},
		{
			label: t('questions_builder'),
			route: getRouteWithLocale({
				route: QUESTION_BUILDER_ROUTES.QUESTION_BUILDER_LIST
			}),
			routesToActivate: [
				QUESTION_BUILDER_ROUTES.QUESTION_BUILDER_LIST,
				QUESTION_BUILDER_ROUTES.CREATE_QUESTION_BUILDER,
				QUESTION_BUILDER_ROUTES.EDIT_QUESTION_BUILDER
			],
			...QUESTIONS_BUILDER_PERMISSIONS.canViewQuestionsBuilderPage()
		},
		{
			label: t('evaluation_forms_new'),
			routesToActivate: [
				EVALUATION_FORM_ROUTES.LIST,
				EVALUATION_FORM_ROUTES.CREATE,
				EVALUATION_FORM_ROUTES.UPDATE
			],
			...SETTINGS_BUILDER_PERMISSIONS.canViewEvaluationFormsPage(),
			subItems: [
				{
					label: t('evaluation_forms_list'),
					route: getRouteWithLocale({
						route: EVALUATION_FORM_ROUTES.LIST
					}),
					routesToActivate: [
						EVALUATION_FORM_ROUTES.LIST,
						EVALUATION_FORM_ROUTES.CREATE,
						EVALUATION_FORM_ROUTES.UPDATE
					],
					...SETTINGS_EVALUATION_FORM_PERMISSIONS.canViewEvaluationFormList()
				},
				{
					label: t('evaluation_forms_layouts'),
					route: getRouteWithLocale({
						route: EVALUATION_FORM_ROUTES.LAYOUT
					}),
					routesToActivate: [
						EVALUATION_FORM_ROUTES.LAYOUT,
						EVALUATION_FORM_ROUTES.EVALUATION_FORM_LAYOUTS_UPDATE,
						EVALUATION_FORM_ROUTES.EVALUATION_FORM_LAYOUTS_CREATE
					],
					...SETTINGS_EVALUATION_FORM_PERMISSIONS.canViewEvaluationFormLayoutPage()
				},
				{
					label: t('evaluation_forms_themes'),
					route: getRouteWithLocale({
						route: SETTINGS_EVALUATION_FORM_ROUTES.LIST_THEMES
					}),
					routesToActivate: [SETTINGS_EVALUATION_FORM_ROUTES.LIST_THEMES],
					...SETTINGS_EVALUATION_FORM_PERMISSIONS.canViewEvaluationFormThemeList()
				}
			]
		},
		{
			label: t('inviews'),
			route: getRouteWithLocale({route: ADMIN_SETTINGS_ROUTES.INVIEWS}),
			routesToActivate: [
				ADMIN_SETTINGS_ROUTES.INVIEWS,
				INVIEWS_SETTINGS_ROUTES.ADD_INVIEWS_TARGET_PROFILE,
				INVIEWS_SETTINGS_ROUTES.EDIT_INVIEWS_TARGET_PROFILE
			],
			...ADMIN_SETTINGS_PERMISSIONS.canViewInviewsSettingsPage({
				user,
				websiteSettings
			})
		},
		{
			label: t('survey_builder'),
			routesToActivate: [ADMIN_SETTINGS_ROUTES.SURVEY_BUILDER, `${ADMIN_SETTINGS_ROUTES.SURVEY_BUILDER}/*`],
			...SETTINGS_BUILDER_PERMISSIONS.canViewSurveyBuilderPage(),
			subItems: [
				{
					label: t('survey_builder_list'),
					route: getRouteWithLocale({
						route: SETTINGS_SURVEY_BUILDER_ROUTES.LIST
					}),
					routesToActivate: [
						SETTINGS_SURVEY_BUILDER_ROUTES.LIST,
						SETTINGS_SURVEY_BUILDER_ROUTES.CREATE,
						SETTINGS_SURVEY_BUILDER_ROUTES.UPDATE
					],
					...SETTINGS_BUILDER_PERMISSIONS.canViewSurveyBuilderListPage()
				},
				{
					label: t('surveys_layouts'),
					route: getRouteWithLocale({route: SETTINGS_SURVEY_BUILDER_ROUTES.LAYOUT_LIST}),
					routesToActivate: [
						SETTINGS_SURVEY_BUILDER_ROUTES.LAYOUT_LIST,
						SETTINGS_SURVEY_BUILDER_ROUTES.LAYOUT_CREATE,
						SETTINGS_SURVEY_BUILDER_ROUTES.LAYOUT_UPDATE
					],
					...SETTINGS_BUILDER_PERMISSIONS.canViewSurveyBuilderLayoutPage()
				},
				{
					label: t('surveys_themes'),
					route: getRouteWithLocale({route: SETTINGS_SURVEY_BUILDER_ROUTES.THEME_LIST}),
					routesToActivate: [SETTINGS_SURVEY_BUILDER_ROUTES.THEME_LIST],
					...SETTINGS_BUILDER_PERMISSIONS.canViewSurveyBuilderThemePage()
				}
			]
		},
		{
			label: t('visa_management'),
			route: getRouteWithLocale({
				route: VISA_MANAGEMENT_SETTINGS_ROUTES.VISA_MANAGEMENT
			}),
			routesToActivate: [
				VISA_MANAGEMENT_SETTINGS_ROUTES.VISA_MANAGEMENT,
				VISA_MANAGEMENT_SETTINGS_ROUTES.CREATE_VISA,
				VISA_MANAGEMENT_SETTINGS_ROUTES.UPDATE_VISA
			],
			...VISA_MANAGEMENT_PERMISSIONS.canViewVisaManagementSettingsDetails()
		},
		{
			label: t('reminders'),
			route: getRouteWithLocale({route: ADMIN_SETTINGS_ROUTES.REMINDERS}),
			routesToActivate: [ADMIN_SETTINGS_ROUTES.REMINDERS],
			...SETTINGS_REMINDERS_PERMISSIONS.canViewRemindersSettings({user})
		},
		{
			label: t('extra_fields_menu_item'),
			route: getRouteWithLocale({
				route: JOB_EXTRA_FIELDS_ROUTES.LIST_JOB_EXTRA_FIELDS
			}),
			routesToActivate: [
				JOB_EXTRA_FIELDS_ROUTES.LIST_JOB_EXTRA_FIELDS,
				JOB_EXTRA_FIELDS_ROUTES.CREATE_JOB_EXTRA_FIELDS,
				JOB_EXTRA_FIELDS_ROUTES.UPDATE_JOB_EXTRA_FIELDS
			],
			...JOB_POST_EXTRA_FIELDS_PERMISSIONS.canViewJobPostExtraFieldsList()
		},
		{
			label: t('exportable_fields_menu_item'),
			routesToActivate: [ADMIN_SETTINGS_ROUTES.EXPORTABLE_FIELDS, `${ADMIN_SETTINGS_ROUTES.EXPORTABLE_FIELDS}/*`],
			...ADMIN_SETTINGS_PERMISSIONS.canViewExportableFields(),
			subItems: [
				{
					label: t('job-post_exportable_fields'),
					route: getRouteWithLocale({
						route: EXPORTABLE_FIELDS_ROUTES.JOB_POST
					}),
					routesToActivate: [EXPORTABLE_FIELDS_ROUTES.JOB_POST],
					...ADMIN_SETTINGS_PERMISSIONS.canViewJobPostExportableFieldsPage()
				},
				{
					label: t('job-application_exportable_fields'),
					route: getRouteWithLocale({
						route: EXPORTABLE_FIELDS_ROUTES.JOB_APPLICATION
					}),
					routesToActivate: [EXPORTABLE_FIELDS_ROUTES.JOB_APPLICATION],
					...ADMIN_SETTINGS_PERMISSIONS.canViewJobApplicationExportableFieldsPage()
				}
			]
		},
		{
			label: t('sorting_criteria'),
			route: getRouteWithLocale({route: ADMIN_SETTINGS_ROUTES.SORTING_CRITERIA}),
			routesToActivate: [ADMIN_SETTINGS_ROUTES.SORTING_CRITERIA],
			...SETTINGS_SORTING_CRITERIA_PERMISSIONS.canViewSortingCriteriaSettingsPage()
		},
		{
			label: t('dictionary'),
			route: getRouteWithLocale({
				route: SETTINGS_ROUTES.DICTIONARY_SETTINGS
			}),
			routesToActivate: [SETTINGS_ROUTES.DICTIONARY_SETTINGS],
			...ADMIN_SETTINGS_PERMISSIONS.canViewDictionarySettingsPage({
				user
			})
		},
		{
			label: t('assessment_builder'),
			route: getRouteWithLocale({
				route: ASSESSMENT_BUILDER_ROUTES.LIST
			}),
			routesToActivate: [
				ASSESSMENT_BUILDER_ROUTES.LIST,
				ASSESSMENT_BUILDER_ROUTES.CREATE,
				ASSESSMENT_BUILDER_ROUTES.UPDATE
			],
			...SETTINGS_ASSESSMENT_BUILDER_PERMISSIONS.canViewAssessmentBuilderList()
		},
		{
			label: t('audit_log_settings'),
			route: getRouteWithLocale({
				route: SETTINGS_ROUTES.AUDIT_LOG_SETTINGS
			}),
			routesToActivate: [SETTINGS_ROUTES.AUDIT_LOG_SETTINGS],
			...ADMIN_SETTINGS_PERMISSIONS.canViewAuditLogSettingsPage({
				user
			})
		},
		{
			label: t('audit_log_security_settings'),
			route: getRouteWithLocale({
				route: SETTINGS_ROUTES.AUDIT_LOG_SECURITY_SETTINGS
			}),
			routesToActivate: [SETTINGS_ROUTES.AUDIT_LOG_SECURITY_SETTINGS],
			...ADMIN_SETTINGS_PERMISSIONS.canViewAuditSecuritySettingsPage({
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
		route: getRouteWithLocale({route: JOB_SEEKER_LOOKUPS_ROUTES.SECTORS}),
		routesToActivate: [JOB_SEEKER_LOOKUPS_ROUTES.SECTORS],
		isVisible: true
	},
	{
		label: t('functional_area'),
		route: getRouteWithLocale({
			route: JOB_SEEKER_LOOKUPS_ROUTES.FUNCTIONAL_AREAS
		}),
		routesToActivate: [JOB_SEEKER_LOOKUPS_ROUTES.FUNCTIONAL_AREAS],
		isVisible: true
	},
	{
		label: t('countries_cities'),
		route: getRouteWithLocale({
			route: JOB_SEEKER_LOOKUPS_ROUTES.COUNTRIES_AND_CITIES
		}),
		routesToActivate: [JOB_SEEKER_LOOKUPS_ROUTES.COUNTRIES_AND_CITIES],
		isVisible: true
	},
	{
		label: t('education_level'),
		route: getRouteWithLocale({
			route: JOB_SEEKER_LOOKUPS_ROUTES.EDUCATION_LEVELS
		}),
		routesToActivate: [JOB_SEEKER_LOOKUPS_ROUTES.EDUCATION_LEVELS],
		isVisible: true
	},
	{
		label: t('universities'),
		route: getRouteWithLocale({
			route: JOB_SEEKER_LOOKUPS_ROUTES.UNIVERSITIES
		}),
		routesToActivate: [JOB_SEEKER_LOOKUPS_ROUTES.UNIVERSITIES],
		isVisible: true
	},
	{
		label: t('study_major'),
		route: getRouteWithLocale({
			route: JOB_SEEKER_LOOKUPS_ROUTES.STUDY_MAJORS
		}),
		routesToActivate: [JOB_SEEKER_LOOKUPS_ROUTES.STUDY_MAJORS],
		isVisible: true
	},
	{
		label: t('experience_level'),
		route: getRouteWithLocale({
			route: JOB_SEEKER_LOOKUPS_ROUTES.EXPERIENCE_LEVEL
		}),
		routesToActivate: [JOB_SEEKER_LOOKUPS_ROUTES.EXPERIENCE_LEVEL],
		isVisible: true
	},
	{
		label: t('gender'),
		route: getRouteWithLocale({route: JOB_SEEKER_LOOKUPS_ROUTES.GENDERS}),
		routesToActivate: [JOB_SEEKER_LOOKUPS_ROUTES.GENDERS],
		isVisible: true
	},
	{
		label: t('marital_status'),
		route: getRouteWithLocale({
			route: JOB_SEEKER_LOOKUPS_ROUTES.MARITAL_STATUS
		}),
		routesToActivate: [JOB_SEEKER_LOOKUPS_ROUTES.MARITAL_STATUS],
		isVisible: true
	},
	{
		label: t('visa_status'),
		route: getRouteWithLocale({
			route: JOB_SEEKER_LOOKUPS_ROUTES.VISA_STATUS
		}),
		routesToActivate: [JOB_SEEKER_LOOKUPS_ROUTES.VISA_STATUS],
		isVisible: true
	},
	{
		label: t('skills'),
		route: getRouteWithLocale({route: JOB_SEEKER_LOOKUPS_ROUTES.SKILLS}),
		routesToActivate: [JOB_SEEKER_LOOKUPS_ROUTES.SKILLS],
		isVisible: true
	},
	{
		label: t('languages'),
		route: getRouteWithLocale({route: JOB_SEEKER_LOOKUPS_ROUTES.LANGUAGES}),
		routesToActivate: [JOB_SEEKER_LOOKUPS_ROUTES.LANGUAGES],
		isVisible: true
	},
	{
		label: t('hiring_sources'),
		route: getRouteWithLocale({
			route: JOB_SEEKER_LOOKUPS_ROUTES.HIRING_SOURCES
		}),
		routesToActivate: [JOB_SEEKER_LOOKUPS_ROUTES.HIRING_SOURCES],
		isVisible: true
	},
	{
		label: t('hiring_types'),
		route: getRouteWithLocale({
			route: JOB_SEEKER_LOOKUPS_ROUTES.HIRING_TYPES
		}),
		routesToActivate: [JOB_SEEKER_LOOKUPS_ROUTES.HIRING_TYPES],
		isVisible: true
	},
	{
		label: t('locations'),
		route: getRouteWithLocale({
			route: JOB_SEEKER_LOOKUPS_ROUTES.LOCATIONS
		}),
		routesToActivate: [JOB_SEEKER_LOOKUPS_ROUTES.LOCATIONS],
		isVisible: true
	},
	{
		label: t('notice_periods'),
		route: getRouteWithLocale({
			route: JOB_SEEKER_LOOKUPS_ROUTES.NOTICE_PERIODS
		}),
		routesToActivate: [JOB_SEEKER_LOOKUPS_ROUTES.NOTICE_PERIODS],
		isVisible: true
	},
	{
		label: t('expected_monthly_salary_percentage_ranges'),
		route: getRouteWithLocale({
			route: JOB_SEEKER_LOOKUPS_ROUTES.EXPECTED_SALARY_PERCENTAGE_RANGES
		}),
		routesToActivate: [JOB_SEEKER_LOOKUPS_ROUTES.EXPECTED_SALARY_PERCENTAGE_RANGES],
		...SETTINGS_LOOKUPS_PERMISSIONS.canViewExpectedMonthlySalarySettingsPage({
			websiteSettings
		})
	},
	{
		label: t('referral_relationship'),
		route: getRouteWithLocale({
			route: JOB_SEEKER_LOOKUPS_ROUTES.REFERRAL_RELATIONSHIP
		}),
		routesToActivate: [JOB_SEEKER_LOOKUPS_ROUTES.REFERRAL_RELATIONSHIP],
		...SETTINGS_LOOKUPS_PERMISSIONS.canViewReferralRelationshipSettingsPage({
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
		isVisible: true
	},
	{
		label: t('functional_area'),
		route: getRouteWithLocale({
			route: JOB_POST_LOOKUPS_ROUTES.FUNCTIONAL_AREAS
		}),
		routesToActivate: [JOB_POST_LOOKUPS_ROUTES.FUNCTIONAL_AREAS],
		isVisible: true
	},
	{
		label: t('departments'),
		route: getRouteWithLocale({
			route: JOB_POST_LOOKUPS_ROUTES.DEPARTMENTS
		}),
		routesToActivate: [JOB_POST_LOOKUPS_ROUTES.DEPARTMENTS],
		isVisible: true
	},
	{
		label: t('countries_cities'),
		route: getRouteWithLocale({
			route: JOB_POST_LOOKUPS_ROUTES.COUNTRIES_AND_CITIES
		}),
		routesToActivate: [JOB_POST_LOOKUPS_ROUTES.COUNTRIES_AND_CITIES],
		isVisible: true
	},
	{
		label: t('education_level'),
		route: getRouteWithLocale({
			route: JOB_POST_LOOKUPS_ROUTES.EDUCATION_LEVELS
		}),
		routesToActivate: [JOB_POST_LOOKUPS_ROUTES.EDUCATION_LEVELS],
		isVisible: true
	},
	{
		label: t('experience_level'),
		route: getRouteWithLocale({
			route: JOB_POST_LOOKUPS_ROUTES.EXPERIENCE_LEVEL
		}),
		routesToActivate: [JOB_POST_LOOKUPS_ROUTES.EXPERIENCE_LEVEL],
		isVisible: true
	},
	{
		label: t('job_types'),
		route: getRouteWithLocale({
			route: JOB_POST_LOOKUPS_ROUTES.JOB_TYPES
		}),
		routesToActivate: [JOB_POST_LOOKUPS_ROUTES.JOB_TYPES],
		isVisible: true
	},
	{
		label: t('gender'),
		route: getRouteWithLocale({route: JOB_POST_LOOKUPS_ROUTES.GENDERS}),
		routesToActivate: [JOB_POST_LOOKUPS_ROUTES.GENDERS],
		isVisible: true
	},
	{
		label: t('marital_status'),
		route: getRouteWithLocale({
			route: JOB_POST_LOOKUPS_ROUTES.MARITAL_STATUS
		}),
		routesToActivate: [JOB_POST_LOOKUPS_ROUTES.MARITAL_STATUS],
		isVisible: true
	},
	{
		label: t('visa_status'),
		route: getRouteWithLocale({
			route: JOB_POST_LOOKUPS_ROUTES.VISA_STATUS
		}),
		routesToActivate: [JOB_POST_LOOKUPS_ROUTES.VISA_STATUS],
		isVisible: true
	},
	{
		label: t('skills'),
		route: getRouteWithLocale({route: JOB_POST_LOOKUPS_ROUTES.SKILLS}),
		routesToActivate: [JOB_POST_LOOKUPS_ROUTES.SKILLS],
		isVisible: true
	},
	{
		label: t('languages'),
		route: getRouteWithLocale({route: JOB_POST_LOOKUPS_ROUTES.LANGUAGES}),
		routesToActivate: [JOB_POST_LOOKUPS_ROUTES.LANGUAGES],
		isVisible: true
	},
	{
		label: t('benefits'),
		route: getRouteWithLocale({route: JOB_POST_LOOKUPS_ROUTES.BENEFITS}),
		routesToActivate: [JOB_POST_LOOKUPS_ROUTES.BENEFITS],
		isVisible: true
	},
	{
		label: t('certificates'),
		route: getRouteWithLocale({
			route: JOB_POST_LOOKUPS_ROUTES.CERTIFICATES
		}),
		routesToActivate: [JOB_POST_LOOKUPS_ROUTES.CERTIFICATES],
		isVisible: true
	},
	{
		label: t('age_groups'),
		route: getRouteWithLocale({
			route: JOB_POST_LOOKUPS_ROUTES.AGE_GROUPS
		}),
		routesToActivate: [JOB_POST_LOOKUPS_ROUTES.AGE_GROUPS],
		isVisible: true
	},
	{
		label: t('notice_periods'),
		route: getRouteWithLocale({
			route: JOB_POST_LOOKUPS_ROUTES.NOTICE_PERIODS
		}),
		routesToActivate: [JOB_POST_LOOKUPS_ROUTES.NOTICE_PERIODS],
		isVisible: true
	},
	{
		label: t('rejection_reasons'),
		route: getRouteWithLocale({
			route: JOB_POST_LOOKUPS_ROUTES.REJECTION_REASONS
		}),
		routesToActivate: [JOB_POST_LOOKUPS_ROUTES.REJECTION_REASONS],
		isVisible: true
	},
	{
		label: t('cancellation_reasons'),
		route: getRouteWithLocale({
			route: JOB_POST_LOOKUPS_ROUTES.CANCELLATION_REASONS
		}),
		routesToActivate: [JOB_POST_LOOKUPS_ROUTES.CANCELLATION_REASONS],
		isVisible: true
	},
	{
		label: t('hospitals'),
		route: getRouteWithLocale({
			route: JOB_POST_LOOKUPS_ROUTES.HOSPITALS
		}),
		routesToActivate: [JOB_POST_LOOKUPS_ROUTES.HOSPITALS],
		isVisible: true
	},
	{
		label: t('contract_types'),
		route: getRouteWithLocale({
			route: JOB_POST_LOOKUPS_ROUTES.CONTRACT_TYPES
		}),
		routesToActivate: [JOB_POST_LOOKUPS_ROUTES.CONTRACT_TYPES],
		...SETTINGS_LOOKUPS_PERMISSIONS.canViewContractTypeSettingsPage({
			websiteSettings
		})
	},
	{
		label: t('contract_periods'),
		route: getRouteWithLocale({
			route: JOB_POST_LOOKUPS_ROUTES.CONTRACT_PERIODS
		}),
		routesToActivate: [JOB_POST_LOOKUPS_ROUTES.CONTRACT_PERIODS],
		isVisible: true
	}
];

export const getSettingsMultiEmployerDropdownRoutes = ({t}: {t: ITranslateFunction}): INavItem[] => [
	{
		label: t('company_sizes'),
		route: getRouteWithLocale({
			route: MULTI_EMPLOYER_LOOKUPS_ROUTES.COMPANY_SIZES
		}),
		routesToActivate: [MULTI_EMPLOYER_LOOKUPS_ROUTES.COMPANY_SIZES],
		isVisible: true
	},
	{
		label: t('company_classifications'),
		route: getRouteWithLocale({
			route: MULTI_EMPLOYER_LOOKUPS_ROUTES.COMPANY_CLASSIFICATIONS
		}),
		routesToActivate: [MULTI_EMPLOYER_LOOKUPS_ROUTES.COMPANY_CLASSIFICATIONS],
		isVisible: true
	},
	{
		label: t('company_types'),
		route: getRouteWithLocale({
			route: MULTI_EMPLOYER_LOOKUPS_ROUTES.COMPANY_TYPES
		}),
		routesToActivate: [MULTI_EMPLOYER_LOOKUPS_ROUTES.COMPANY_TYPES],
		isVisible: true
	}
];
