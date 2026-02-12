import {KbEditor} from '@core-adapter/_lib/components/kb-editor/kb-editor';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';
import {FunctionComponent} from 'react';
import {
	ALERT_TEMPLATES_USAGE_TAB_VALUES,
	STAGE_ACTIONS,
	EMAIL_TIMING_OPTIONS,
	REFERENCE_POINT_OPTIONS,
	DELAY_OPTIONS
} from '@settings/_lib/constants/alert-templates.constant';
import {ALERT_TEMPLATES_API_LINKS} from '@settings/_lib/constants/api';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {IStageAction} from '@settings/_lib/models/alert-templates/alert-templates.interface';
import {getFieldTranslation} from '@bloovo/web-core/utils';

export const getEmailTemplateEnabledSchema = ({
	alertType
}: {
	alertType: 'email-templates' | 'sms-templates' | 'notifications-templates';
}): InputSchema => {
	const fieldNames: Record<string, string> = {
		[ALERT_TEMPLATES_USAGE_TAB_VALUES.EMAIL_TEMPLATES]: 'email_enabled',
		[ALERT_TEMPLATES_USAGE_TAB_VALUES.SMS_TEMPLATES]: 'sms_enabled',
		[ALERT_TEMPLATES_USAGE_TAB_VALUES.NOTIFICATIONS_TEMPLATES]: 'notification_enabled'
	};

	return {
		inputType: INPUT_TYPE.SWITCH,
		name: fieldNames[alertType] || 'email_enabled',
		label: '',
		size: 'sm'
	};
};

export const getEmailTemplateSubjectSchema = ({
	t,
	alertType,
	selectedLanguage
}: {
	t: ITranslateFunction;
	alertType: 'email-templates' | 'sms-templates' | 'notifications-templates';
	selectedLanguage: string;
}): InputSchema | null => {
	const isSms = alertType === ALERT_TEMPLATES_USAGE_TAB_VALUES.SMS_TEMPLATES;
	const isNotification = alertType === ALERT_TEMPLATES_USAGE_TAB_VALUES.NOTIFICATIONS_TEMPLATES;

	// SMS templates don't have a subject field
	if (isSms) {
		return null;
	}

	const fieldName = isNotification ? 'notification_title' : 'subject';

	return {
		inputType: INPUT_TYPE.TEXT,
		name: `${selectedLanguage}.${fieldName}`,
		label: isNotification ? t('notification_title') : t('subject'),
		placeholder: t('enter'),
		validations: [
			{
				rule: 'required'
			}
		]
	};
};

export const getEmailTemplateContentSchema = ({
	t,
	alertType,
	selectedLanguage
}: {
	t: ITranslateFunction;
	alertType: 'email-templates' | 'sms-templates' | 'notifications-templates';
	selectedLanguage: string;
}): InputSchema => {
	const isSms = alertType === ALERT_TEMPLATES_USAGE_TAB_VALUES.SMS_TEMPLATES;
	const isNotification = alertType === ALERT_TEMPLATES_USAGE_TAB_VALUES.NOTIFICATIONS_TEMPLATES;

	if (isSms) {
		return {
			inputType: INPUT_TYPE.TEXT_AREA,
			name: `${selectedLanguage}.sms_content`,
			label: t('sms_content'),
			placeholder: t('enter'),
			validations: [
				{
					rule: 'required'
				}
			]
		};
	}

	const fieldName = isNotification ? 'notification_content' : 'content';

	return {
		inputType: INPUT_TYPE.TEXT_EDITOR,
		component: KbEditor as FunctionComponent<{schema: InputSchema}>,
		name: `${selectedLanguage}.${fieldName}`,
		label: '',
		validations: [
			{
				rule: 'required'
			}
		]
	};
};

export const getCustomTemplateSchema = ({t, locale}: {t: ITranslateFunction; locale: string}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'name',
			label: t('template_name'),
			placeholder: t('enter_template_name'),
			validations: [
				{
					rule: 'required'
				}
			]
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'action',
			label: t('associated_action'),
			placeholder: t('select_action'),
			dropdownConfig: {
				api: ALERT_TEMPLATES_API_LINKS.STAGE_ACTIONS
			},
			options: ({data}) => {
				return (
					(data as IStageAction[])
						?.filter((action) => action.name === STAGE_ACTIONS.CHECKLIST_WITH_UPLOAD)
						.map((action) => ({
							id: action._id,
							value: action._id,
							label: getFieldTranslation({
								field: action,
								locale
							})
						})) || []
				);
			},
			validations: [
				{
					rule: 'required'
				}
			],
			SWRConfig
		}
	];
};

export const getAutomatedEmailToggleSchema = ({t}: {t: ITranslateFunction}): InputSchema => {
	return {
		inputType: INPUT_TYPE.SWITCH,
		name: 'schedule_email_enabled',
		label: t('enable_automated_email'),
		size: 'sm'
	};
};

export const getDelayEnabledToggleSchema = (): InputSchema => {
	return {
		inputType: INPUT_TYPE.SWITCH,
		name: 'delay_enabled',
		label: '',
		size: 'sm'
	};
};

export const getDelaySchema = ({t}: {t: ITranslateFunction}): InputSchema => {
	return {
		inputType: INPUT_TYPE.DROPDOWN,
		name: 'delay',
		label: t('after'),
		placeholder: t('select'),
		options: () => DELAY_OPTIONS({t}),
		validations: [
			{
				rule: 'required'
			}
		],
		SWRConfig
	};
};

export const getEmailTimingSchema = ({t}: {t: ITranslateFunction}): InputSchema => {
	return {
		inputType: INPUT_TYPE.DROPDOWN,
		name: 'schedule_email_config.when',
		label: t('email_timing'),
		placeholder: t('select'),
		options: () => EMAIL_TIMING_OPTIONS({t}),
		validations: [
			{
				rule: 'required'
			}
		],
		SWRConfig
	};
};

export const getReferencePointSchema = ({t}: {t: ITranslateFunction}): InputSchema => {
	return {
		inputType: INPUT_TYPE.DROPDOWN,
		name: 'schedule_email_config.reference_point',
		label: t('email_trigger_based_on'),
		placeholder: t('select'),
		options: () => REFERENCE_POINT_OPTIONS({t}),
		validations: [
			{
				rule: 'required'
			}
		],
		SWRConfig
	};
};
