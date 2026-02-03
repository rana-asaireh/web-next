import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbOption, IKbTab} from '@bloovo/web-core/ui';

export const ALERT_TEMPLATES_ROUTES = {
	ALERT_TEMPLATES: '/settings/alert-templates'
};

export const ALERT_TEMPLATES_TYPES = ({
	t,
	isCustomEmailsEnabled = true
}: {
	t: ITranslateFunction;
	isCustomEmailsEnabled?: boolean;
}): IKbTab[] => {
	const tabs = [
		{
			value: 'email-templates',
			label: t('email_templates')
		}
	];

	if (isCustomEmailsEnabled) {
		tabs.push({
			value: 'custom-templates',
			label: t('custom_templates')
		});
	}

	return tabs;
};

export const ALERT_TEMPLATES_TAB_VALUES = {
	EMAIL_TEMPLATES: 'email-templates',
	CUSTOM_TEMPLATES: 'custom-templates'
};

export const ALERT_TEMPLATES_USAGE_TYPES = ({
	t,
	isSmsEnabled = true
}: {
	t: ITranslateFunction;
	isSmsEnabled?: boolean;
}): IKbTab[] => {
	const tabs = [
		{
			value: 'email-templates',
			label: t('email_templates')
		}
	];

	if (isSmsEnabled) {
		tabs.push({
			value: 'sms-templates',
			label: t('sms_templates')
		});
	}

	tabs.push({
		value: 'notifications-templates',
		label: t('notifications_templates')
	});

	return tabs;
};

export const ALERT_TEMPLATES_USAGE_TAB_VALUES = {
	EMAIL_TEMPLATES: 'email-templates',
	SMS_TEMPLATES: 'sms-templates',
	NOTIFICATIONS_TEMPLATES: 'notifications-templates'
};

export const STAGE_ACTIONS = {
	CHECKLIST_WITH_UPLOAD: 'checklist_with_upload'
};

export const EMAIL_TIMING_OPTIONS = ({t}: {t: ITranslateFunction}): IKbOption[] => [
	{id: 'Before', value: 'Before', label: t('before')},
	{id: 'After', value: 'After', label: t('after')}
];

export const REFERENCE_POINT_OPTIONS = ({t}: {t: ITranslateFunction}): IKbOption[] => [
	{id: 'joining_date_time', value: 'joining_date_time', label: t('joining_date_time')}
];

export const DELAY_OPTIONS = ({t}: {t: ITranslateFunction}): IKbOption[] => [
	{id: '1', value: '1', label: t('one_day')},
	{id: '2', value: '2', label: t('two_days')},
	{id: '3', value: '3', label: t('three_days')},
	{id: '4', value: '4', label: t('four_days')},
	{id: '5', value: '5', label: t('five_days')},
	{id: '6', value: '6', label: t('six_days')},
	{id: '7', value: '7', label: t('seven_days')},
	{id: '8', value: '8', label: t('eight_days')},
	{id: '9', value: '9', label: t('nine_days')},
	{id: '10', value: '10', label: t('ten_days')},
	{id: '11', value: '11', label: t('eleven_days')},
	{id: '12', value: '12', label: t('twelve_days')},
	{id: '13', value: '13', label: t('thirteen_days')},
	{id: '14', value: '14', label: t('fourteen_days')},
	{id: '15', value: '15', label: t('fifteen_days')}
];

export const DEFAULT_EMAIL_TEMPLATE_VARIABLES = [
	'user_name',
	'company_name',
	'position_title',
	'job_title',
	'stage_name',
	'job_title_ar',
	'my_jobs',
	'arabic_my_jobs',
	'job_code',
	'job_reference_id',
	'jobseeker_myjobs_page_link',
	'candidate_name',
	'candidate_refrence_id',
	'hospital_name',
	'hospital_location',
	'coordinator_name',
	'coordinator_phone_number',
	'recruiter_name',
	'application_link',
	'check_list_link',
	'item_list',
	'organization_name',
	'candidate_joining_date',
	'applicant_name_ar',
	'short_candidate_joining_time'
];
