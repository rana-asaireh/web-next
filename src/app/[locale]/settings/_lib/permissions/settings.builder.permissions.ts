import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';

// Permissions for Questions, Evaluation Forms, Surveys Builder and Assessments Builder pages

export const SETTINGS_BUILDER_PERMISSIONS = {
	canViewQuestionsBuilderPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.QUESTIONNAIRE_LIST]
	}),
	canViewEvaluationFormsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.EVALUATION_FORM_LIST]
	}),
	canViewEvaluationFormLayoutsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.EVALUATION_FORM_LAYOUTS_LIST]
	}),
	canViewEvaluationFormThemePage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.EVALUATION_FORM_THEME_LIST]
	}),
	canViewSurveyBuilderPage: (): IKbProtectedItem => ({
		requiredPermissions: [
			USER_PERMISSIONS.SURVEY_LIST,
			USER_PERMISSIONS.SURVEY_LAYOUTS_LIST,
			USER_PERMISSIONS.SURVEY_THEME_LIST
		]
	}),
	canViewSurveyBuilderListPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.SURVEY_LIST]
	}),
	canViewSurveyBuilderLayoutPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.SURVEY_LAYOUTS_LIST]
	}),

	canViewEvaluationFormLayoutBuilderPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.EVALUATION_FORM_LAYOUTS_LIST]
	}),
	canCreateEvaluationFormLayout: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.EVALUATION_FORM_LAYOUTS_CREATE]
	}),
	canUpdateEvaluationFormLayout: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.EVALUATION_FORM_LAYOUTS_UPDATE]
	}),
	canDeleteEvaluationFormLayout: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.EVALUATION_FORM_LAYOUTS_DELETE]
	}),
	canViewSurveyBuilderThemePage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.SURVEY_THEME_LIST]
	}),
	canViewAssessmentBuilderPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.ASSESSMENTS_LIST]
	})
};
