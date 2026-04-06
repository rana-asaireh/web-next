'use client';

import {IActiveService} from '@settings/_lib/models/website-settings.interface';
import {INPUT_TYPE, VALIDATION_RULES} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema, InputType} from '@bloovo/web-core/ui';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {
	ISmsFieldDefinition,
	ISmsServiceProvider,
	ISmsSettingsFormValues
} from '@system-admin/_lib/models/system-admin.interface';

export const SMS_ENABLED_CHECKBOX_VALUE = 'sms_enabled';
export const isSmsFormEnabled = (value: unknown): boolean =>
	Array.isArray(value) && value.includes(SMS_ENABLED_CHECKBOX_VALUE);

export const getSmsSettingsProvidersById = (providers: ISmsServiceProvider[]): Record<string, ISmsServiceProvider> =>
	Object.fromEntries(providers.map((p) => [p._id, p]));

const stringFromRequiredField = (value: string | ISmsFieldDefinition | undefined): string => {
	if (value == null) return '';
	if (typeof value === 'string') return value;

	return value.default ?? value.value ?? '';
};

export const resolveSmsConfigFieldLabel = ({
	fieldKey,
	provider,
	t,
	locale
}: {
	fieldKey: string;
	provider?: ISmsServiceProvider;
	t: ITranslateFunction;
	locale: string;
}): string => {
	const raw = provider?.required_fields?.[fieldKey];
	if (raw != null && typeof raw === 'object') {
		if (raw.translations) {
			const label = getFieldTranslation({field: raw as never, locale});
			if (label) return label;
		}
		const loc = locale.toLowerCase();
		const keys: (keyof ISmsFieldDefinition)[] = [
			'label',
			loc.startsWith('ar') ? 'label_ar' : 'label_en',
			'title',
			'readable_title',
			'display_name',
			'name'
		];
		for (const k of keys) {
			const part = raw[k];
			if (typeof part === 'string' && part) return part;
		}
		for (const k of [loc, 'en', 'ar']) {
			const part = (raw as Record<string, unknown>)[k];
			if (typeof part === 'string' && part) return part;
		}
	}
	const tf = t as ITranslateFunction & {has?: (key: string) => boolean};
	if (tf.has?.(fieldKey)) {
		const text = tf(fieldKey);
		if (text) return text;
	}

	return fieldKey.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
};

export const getSmsConfigFieldInputType = (definition: string | ISmsFieldDefinition | undefined): InputType => {
	if (typeof definition !== 'object' || definition == null) return INPUT_TYPE.TEXT;
	const kind = String(definition.type ?? definition.input_type ?? definition.inputType ?? '').toLowerCase();

	return kind === 'password' || kind === 'secret' ? INPUT_TYPE.PASSWORD : INPUT_TYPE.TEXT;
};

export const getSmsConfigFieldPlaceholder = (
	definition: string | ISmsFieldDefinition | undefined,
	fallback: string
): string =>
	typeof definition === 'object' && definition != null && definition.placeholder ? definition.placeholder : fallback;

export const getUniqueSmsConfigFieldKeys = (providers: ISmsServiceProvider[]): string[] => [
	...new Set(providers.flatMap((p) => Object.keys(p.required_fields ?? {})))
];

export const getConfigFieldKeysForProvider = (
	providersById: Record<string, ISmsServiceProvider>,
	serviceId: string
): string[] => Object.keys(providersById[serviceId]?.required_fields ?? {});

export const buildSmsServiceConfigTemplate = (provider?: ISmsServiceProvider): Record<string, string> => {
	if (!provider) return {};

	return Object.fromEntries(
		Object.entries(provider.required_fields ?? {}).map(([k, v]) => [k, stringFromRequiredField(v)])
	);
};

export const getSmsSettingsDefaultValues = ({
	providers,
	persistedSms
}: {
	providers: ISmsServiceProvider[];
	persistedSms?: IActiveService;
}): ISmsSettingsFormValues => {
	const baseServiceId = providers[0]?._id ?? '';
	const keys = getUniqueSmsConfigFieldKeys(providers);
	const persistedServiceId =
		[persistedSms?.sms_service_id, persistedSms?._id].find(
			(id): id is string => typeof id === 'string' && providers.some((p) => p._id === id)
		) ?? undefined;
	const serviceId = persistedServiceId ?? baseServiceId;
	const provider = serviceId ? providers.find((p) => p._id === serviceId) : undefined;
	const smsEnabledPersisted = persistedSms?.enabled === true || persistedSms?.sms_enabled === true;
	const sms_service_config = Object.fromEntries(
		keys.map((key) => {
			const persistedVal = persistedSms?.[key];
			const fromPersisted = typeof persistedVal === 'string' ? persistedVal : '';
			const fromProvider = provider ? stringFromRequiredField(provider.required_fields?.[key]) : '';

			return [key, fromPersisted || fromProvider];
		})
	);

	return {
		sms_enabled: smsEnabledPersisted ? [SMS_ENABLED_CHECKBOX_VALUE] : [],
		sms_service_id: serviceId,
		sms_service_config
	};
};

const mapSmsConfigFieldToInputSchema = ({
	fieldKey,
	providersById,
	t,
	locale
}: {
	fieldKey: string;
	providersById: Record<string, ISmsServiceProvider>;
	t: ITranslateFunction;
	locale: string;
}): InputSchema => {
	const sample = Object.values(providersById).find((p) => fieldKey in (p.required_fields ?? {}));
	const def = sample?.required_fields?.[fieldKey];

	return {
		name: `sms_service_config.${fieldKey}`,
		label: resolveSmsConfigFieldLabel({fieldKey, provider: sample, t, locale}),
		inputType: getSmsConfigFieldInputType(def),
		placeholder: getSmsConfigFieldPlaceholder(def, t('enter')),
		validations: [
			{
				dependsOn: ['sms_enabled', 'sms_service_id'],
				rule: VALIDATION_RULES.CONDITIONAL_VALIDATION,
				conditionalValidation: ({formData}: {formData?: Record<string, unknown>}) => {
					const sid = String(formData?.sms_service_id ?? '');

					return {
						isRequired:
							isSmsFormEnabled(formData?.sms_enabled) &&
							getConfigFieldKeysForProvider(providersById, sid).includes(fieldKey)
					};
				}
			}
		]
	};
};

export const generateSmsSettingsInputSchema = ({
	t,
	locale,
	providersById,
	providerOptions,
	uniqueConfigKeys
}: {
	t: ITranslateFunction;
	locale: string;
	providersById: Record<string, ISmsServiceProvider>;
	providerOptions: {label: string; value: string; id: string}[];
	uniqueConfigKeys: string[];
}): InputSchema[] => {
	return [
		{
			name: 'sms_enabled',
			inputType: INPUT_TYPE.CHECKBOX,
			size: 'sm',
			radius: 'xs',
			options: [{id: SMS_ENABLED_CHECKBOX_VALUE, label: t('sms_enabled'), value: SMS_ENABLED_CHECKBOX_VALUE}]
		},
		{
			name: 'sms_service_id',
			label: t('sms_service_provider'),
			inputType: INPUT_TYPE.DROPDOWN,
			placeholder: t('select'),
			SWRConfig,
			searchable: true,
			clearable: false,
			options: () => providerOptions,
			validations: [
				{
					dependsOn: ['sms_enabled'],
					rule: VALIDATION_RULES.CONDITIONAL_VALIDATION,
					conditionalValidation: ({formData}: {formData?: Record<string, unknown>}) => ({
						isRequired: isSmsFormEnabled(formData?.sms_enabled)
					})
				}
			]
		},
		...uniqueConfigKeys.map((fieldKey) => mapSmsConfigFieldToInputSchema({fieldKey, providersById, t, locale}))
	];
};
