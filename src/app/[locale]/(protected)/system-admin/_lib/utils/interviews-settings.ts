import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbOptionsCallBackParams} from '@bloovo/web-core/inputs';
import {InputSchema} from '@bloovo/web-core/ui';
import {LOOKUP_LINKS} from '@settings/_lib/constants/api';
import {getLookupOptions} from '@settings/_lib/utils/lookups';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {IInterviewOnlineMeetingPayloadEntry} from '@system-admin/_lib/models/interviews-settings.interface';

export const getInterviewMeetingLinkPasscodeRowSchema = ({
	t,
	linkFieldName,
	passcodeFieldName
}: {
	t: ITranslateFunction;
	linkFieldName: string;
	passcodeFieldName: string;
}): InputSchema[] => [
	{
		name: linkFieldName,
		label: t('interview_link'),
		inputType: INPUT_TYPE.TEXT,
		placeholder: t('enter')
	},
	{
		name: passcodeFieldName,
		label: t('interview_pass_code'),
		inputType: INPUT_TYPE.TEXT,
		placeholder: t('enter')
	}
];

export const getInterviewTimeZoneSchema = ({t, locale}: {t: ITranslateFunction; locale: string}): InputSchema[] => [
	{
		inputType: INPUT_TYPE.DROPDOWN,
		SWRConfig,
		name: 'interview_time_zone',
		label: t('interview_time_zone'),
		placeholder: t('select'),
		searchable: true,
		clearable: true,
		isDebounced: true,
		options: ({data}: IKbOptionsCallBackParams) =>
			getLookupOptions({
				data,
				lookupType: 'job_post',
				locale
			}),
		dropdownConfig: {
			api: LOOKUP_LINKS.TIME_ZONE({lookupType: 'job_post'})
		}
	}
];

export const getOutlookProviderUrlSchema = ({t}: {t: ITranslateFunction}): InputSchema[] => [
	{
		name: 'outlook_provider_url',
		label: t('outlook_provider_url'),
		inputType: INPUT_TYPE.TEXT,
		placeholder: t('enter')
	}
];

export const getInterviewsSettingsToggleSchemas = ({t}: {t: ITranslateFunction}): InputSchema[] => [
	{
		name: 'interview_evaluation_approval_enabled',
		label: t('interview_evaluation_approval_enabled'),
		inputType: INPUT_TYPE.SWITCH,
		size: 'sm'
	},
	{
		name: 'evaluation_form_refill_enabled',
		label: t('evaluation_form_refill'),
		inputType: INPUT_TYPE.SWITCH,
		size: 'sm'
	},
	{
		name: 'can_fill_evaluation_before_time',
		label: t('can_fill_evaluation_before_time'),
		inputType: INPUT_TYPE.SWITCH,
		size: 'sm'
	},
	{
		name: 'enable_interviewer_suggested_dates',
		label: t('enable_interviewer_suggested_dates'),
		inputType: INPUT_TYPE.SWITCH,
		size: 'sm'
	},
	{
		name: 'enable_automatic_detection_timezone',
		label: t('enable_automatic_detection_timezone'),
		inputType: INPUT_TYPE.SWITCH,
		size: 'sm'
	},
	{
		name: 'enable_print_interview_details',
		label: t('enable_interview_pdf_export'),
		inputType: INPUT_TYPE.SWITCH,
		size: 'sm'
	},
	{
		name: 'allow_hiring_managers_group_as_interviewers',
		label: t('allow_hiring_managers_group_as_interviewers'),
		inputType: INPUT_TYPE.SWITCH,
		size: 'sm'
	},
	{
		name: 'suggest_interview_date',
		label: t('suggest_interview_date'),
		inputType: INPUT_TYPE.SWITCH,
		size: 'sm'
	},
	{
		name: 'enable_interview_type_selection_for_hiring_manager',
		label: t('enable_interview_type_selection_for_hiring_manager'),
		inputType: INPUT_TYPE.SWITCH,
		size: 'sm'
	},
	{
		name: 'show_last_org_unit_only_interview_easy_approval',
		label: t('show_last_org_unit_only_interview_easy_approval'),
		inputType: INPUT_TYPE.SWITCH,
		size: 'sm'
	},
	{
		name: 'hide_org_easy_offer_approval',
		label: t('hide_org_easy_offer_approval'),
		inputType: INPUT_TYPE.SWITCH,
		size: 'sm'
	}
];

export const setPlatform = (
	key: string,
	link: string | undefined,
	passcode: string | undefined
): Record<string, IInterviewOnlineMeetingPayloadEntry> => {
	const trimmedLink = link?.trim() ?? '';
	const trimmedPasscode = passcode?.trim() ?? '';
	if (trimmedLink || trimmedPasscode) {
		return {[key]: {type: key, link: trimmedLink, passcode: trimmedPasscode}};
	}

	return {};
};
