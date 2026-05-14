import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';

export const withDisabled = ({schemas, disabled}: {schemas: InputSchema[]; disabled: boolean}): InputSchema[] =>
	schemas.map((schema) => ({...schema, disabled}));

const CONDITIONAL_VALIDATION_RULE = 'conditionalValidation' as const;

const requiredWhenTrue = (switchField: string) => [
	{
		dependsOn: [switchField],
		rule: CONDITIONAL_VALIDATION_RULE,
		conditionalValidation: ({formData}: {formData?: Record<string, unknown>}) =>
			formData?.[switchField] ? {isRequired: true} : {isRequired: false}
	}
];

const requiredWhenCurrencyManual = [
	{
		dependsOn: ['switch_exchange_currency_to_automatic_mode'],
		rule: CONDITIONAL_VALIDATION_RULE,
		conditionalValidation: ({formData}: {formData?: Record<string, unknown>}) =>
			formData?.switch_exchange_currency_to_automatic_mode ? {isRequired: false} : {isRequired: true}
	}
];

const MICROSOFT_SEND_INTERVIEW_TIME = {
	AFTER_CANDIDATE_ACCEPTANCE: 'after_candidate_acceptance',
	AFTER_INTERVIEW_CREATION: 'after_interview_creation'
} as const;

export const getMsTeamsSchema = ({t}: {t: ITranslateFunction}): InputSchema[] => [
	{
		name: 'msteams_enabled',
		label: t('enabled'),
		inputType: INPUT_TYPE.SWITCH,
		size: 'sm'
	},
	{
		name: 'msteams_authority',
		label: t('microsoft_teams_authority_link'),
		inputType: INPUT_TYPE.TEXT,
		placeholder: t('enter')
	},
	{
		name: 'msteams_api_link',
		label: t('microsoft_teams_api_link'),
		inputType: INPUT_TYPE.TEXT,
		placeholder: t('enter'),
		validations: requiredWhenTrue('msteams_enabled')
	},
	{
		name: 'msteams_client_id',
		label: t('microsoft_teams_client_id'),
		inputType: INPUT_TYPE.TEXT,
		placeholder: t('enter'),
		validations: requiredWhenTrue('msteams_enabled')
	}
];

export const getPowerBiSchema = ({t}: {t: ITranslateFunction}): InputSchema[] => [
	{
		name: 'power_bi_enabled',
		label: t('enabled'),
		inputType: INPUT_TYPE.SWITCH,
		size: 'sm'
	},
	{
		name: 'power_bi_api_key',
		label: t('power_bi_api_key'),
		inputType: INPUT_TYPE.PASSWORD,
		placeholder: t('enter'),
		readOnly: true
	}
];

export const getZoomSchema = ({t}: {t: ITranslateFunction}): InputSchema[] => [
	{
		name: 'zoom_enabled',
		label: t('enabled'),
		inputType: INPUT_TYPE.SWITCH,
		size: 'sm'
	},
	{
		name: 'zoom_api_link',
		label: t('zoom_api_link'),
		inputType: INPUT_TYPE.TEXT,
		placeholder: t('enter'),
		validations: requiredWhenTrue('zoom_enabled')
	},
	{
		name: 'zoom_client_id',
		label: t('zoom_client_id'),
		inputType: INPUT_TYPE.TEXT,
		placeholder: t('enter'),
		validations: requiredWhenTrue('zoom_enabled')
	},
	{
		name: 'zoom_client_secret',
		label: t('zoom_secret_id'),
		inputType: INPUT_TYPE.TEXT,
		placeholder: t('enter'),
		validations: requiredWhenTrue('zoom_enabled')
	}
];

export const getGoogleMeetSchema = ({t}: {t: ITranslateFunction}): InputSchema[] => [
	{
		name: 'google_meet_enabled',
		label: t('enabled'),
		inputType: INPUT_TYPE.SWITCH,
		size: 'sm'
	},
	{
		name: 'google_meet_client_id',
		label: t('google_meet_client_id'),
		inputType: INPUT_TYPE.TEXT,
		placeholder: t('enter'),
		validations: requiredWhenTrue('google_meet_enabled')
	},
	{
		name: 'google_meet_client_secret',
		label: t('google_meet_secret_id'),
		inputType: INPUT_TYPE.TEXT,
		placeholder: t('enter'),
		validations: requiredWhenTrue('google_meet_enabled')
	}
];

export const getMicrosoftSchema = ({t}: {t: ITranslateFunction}): InputSchema[] => [
	{
		name: 'microsoft_enabled',
		label: t('enabled'),
		inputType: INPUT_TYPE.SWITCH,
		size: 'sm'
	},
	{
		name: 'microsoft_api_link',
		label: t('microsoft_api_link'),
		inputType: INPUT_TYPE.TEXT,
		placeholder: t('enter'),
		validations: requiredWhenTrue('microsoft_enabled')
	},
	{
		name: 'microsoft_client_id',
		label: t('microsoft_client_id'),
		inputType: INPUT_TYPE.TEXT,
		placeholder: t('enter'),
		validations: requiredWhenTrue('microsoft_enabled')
	},
	{
		name: 'microsoft_scope',
		label: t('microsoft_scope'),
		inputType: INPUT_TYPE.TEXT,
		placeholder: t('enter'),
		validations: requiredWhenTrue('microsoft_enabled')
	},
	{
		name: 'microsoft_client_secret',
		label: t('microsoft_client_secret'),
		inputType: INPUT_TYPE.TEXT,
		placeholder: t('enter'),
		validations: requiredWhenTrue('microsoft_enabled')
	},
	{
		name: 'microsoft_send_interview_time',
		label: t('microsoft_send_interview_time'),
		inputType: INPUT_TYPE.DROPDOWN,
		SWRConfig,
		placeholder: t('select'),
		searchable: true,
		clearable: true,
		validations: requiredWhenTrue('microsoft_enabled'),
		options: () => [
			{
				id: MICROSOFT_SEND_INTERVIEW_TIME.AFTER_CANDIDATE_ACCEPTANCE,
				value: MICROSOFT_SEND_INTERVIEW_TIME.AFTER_CANDIDATE_ACCEPTANCE,
				label: t('microsoft_after_candidate_acceptance')
			},
			{
				id: MICROSOFT_SEND_INTERVIEW_TIME.AFTER_INTERVIEW_CREATION,
				value: MICROSOFT_SEND_INTERVIEW_TIME.AFTER_INTERVIEW_CREATION,
				label: t('microsoft_after_interview_creation')
			}
		]
	}
];

export const getInviewsSchema = ({t}: {t: ITranslateFunction}): InputSchema[] => [
	{
		name: 'inviews_enabled',
		label: t('enabled'),
		inputType: INPUT_TYPE.SWITCH,
		size: 'sm'
	},
	{
		name: 'inviews_api_link',
		label: t('inviews_api_link'),
		inputType: INPUT_TYPE.TEXT,
		placeholder: t('enter'),
		validations: requiredWhenTrue('inviews_enabled')
	},
	{
		name: 'inviews_public_link',
		label: t('inviews_public_link'),
		inputType: INPUT_TYPE.TEXT,
		placeholder: t('enter'),
		validations: requiredWhenTrue('inviews_enabled')
	},
	{
		name: 'inviews_secret_key',
		label: t('inviews_secret_key'),
		inputType: INPUT_TYPE.TEXT,
		placeholder: t('enter'),
		validations: requiredWhenTrue('inviews_enabled')
	}
];

export const getShlSchema = ({t}: {t: ITranslateFunction}): InputSchema[] => [
	{
		name: 'shl_enabled',
		label: t('enabled'),
		inputType: INPUT_TYPE.SWITCH,
		size: 'sm'
	},
	{
		name: 'shl_api_link',
		label: t('shl_api_link'),
		inputType: INPUT_TYPE.TEXT,
		placeholder: t('enter'),
		validations: requiredWhenTrue('shl_enabled')
	},
	{
		name: 'shl_code',
		label: t('shl_code'),
		inputType: INPUT_TYPE.TEXT,
		placeholder: t('enter'),
		validations: requiredWhenTrue('shl_enabled')
	},
	{
		name: 'shl_password',
		label: t('shl_password'),
		inputType: INPUT_TYPE.TEXT,
		placeholder: t('enter'),
		validations: requiredWhenTrue('shl_enabled')
	},
	{
		name: 'shl_pushback_base_url',
		label: t('shl_pushback_base_url'),
		inputType: INPUT_TYPE.TEXT,
		placeholder: t('enter'),
		validations: requiredWhenTrue('shl_enabled')
	}
];

export const getWebexSchema = ({t}: {t: ITranslateFunction}): InputSchema[] => [
	{
		name: 'webex_enabled',
		label: t('enabled'),
		inputType: INPUT_TYPE.SWITCH,
		size: 'sm'
	},
	{
		name: 'webex_api_link',
		label: t('webex_api_link'),
		inputType: INPUT_TYPE.TEXT,
		placeholder: t('enter'),
		validations: requiredWhenTrue('webex_enabled')
	},
	{
		name: 'webex_client_id',
		label: t('webex_client_id'),
		inputType: INPUT_TYPE.TEXT,
		placeholder: t('enter'),
		validations: requiredWhenTrue('webex_enabled')
	},
	{
		name: 'webex_client_secret',
		label: t('webex_secret_id'),
		inputType: INPUT_TYPE.TEXT,
		placeholder: t('enter'),
		validations: requiredWhenTrue('webex_enabled')
	},
	{
		name: 'webex_scope',
		label: t('webex_scope'),
		inputType: INPUT_TYPE.TEXT,
		placeholder: t('enter'),
		validations: requiredWhenTrue('webex_enabled')
	}
];

export const getLinkedinSchema = ({t}: {t: ITranslateFunction}): InputSchema[] => [
	{
		name: 'linkedin_job_posting_enabled',
		label: t('enabled'),
		inputType: INPUT_TYPE.SWITCH,
		size: 'sm'
	},
	{
		name: 'linkedin_job_posting_company_id',
		label: t('linkedin_company_id'),
		inputType: INPUT_TYPE.TEXT,
		placeholder: t('enter'),
		validations: requiredWhenTrue('linkedin_job_posting_enabled')
	},
	{
		name: 'linkedin_job_posting_url',
		label: t('linkedin_company_url'),
		inputType: INPUT_TYPE.TEXT,
		placeholder: t('enter'),
		validations: requiredWhenTrue('linkedin_job_posting_enabled')
	}
];

export const getGroqSchema = ({t}: {t: ITranslateFunction}): InputSchema[] => [
	{
		name: 'groq_api_link',
		label: t('groq_api_link'),
		inputType: INPUT_TYPE.TEXT,
		placeholder: t('enter'),
		validations: [{rule: 'required'}]
	},
	{
		name: 'groq_api_key',
		label: t('groq_api_key'),
		inputType: INPUT_TYPE.TEXT,
		placeholder: t('enter'),
		validations: [{rule: 'required'}]
	}
];

export const getCurrencyExchangeSchema = ({t}: {t: ITranslateFunction}): InputSchema[] => [
	{
		name: 'switch_exchange_currency_to_automatic_mode',
		label: t('disable_automatic_currency_exchange'),
		inputType: INPUT_TYPE.SWITCH,
		size: 'sm'
	},
	{
		name: 'currency_exchange_url',
		label: t('currency_exchange_url'),
		inputType: INPUT_TYPE.TEXT,
		placeholder: t('enter'),
		validations: requiredWhenCurrencyManual
	},
	{
		name: 'currency_exchange_key',
		label: t('currency_exchange_key'),
		inputType: INPUT_TYPE.TEXT,
		placeholder: t('enter'),
		validations: requiredWhenCurrencyManual
	}
];
