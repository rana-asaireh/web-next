import {
	IEmailTemplate,
	IEmailTemplateFormData,
	IAlertTemplatesTranslation,
	IAlertTemplatesTranslations,
	IEmailTemplateFields
} from '@settings/_lib/models/alert-templates/alert-templates.interface';
import {ILanguage} from '@settings/_lib/models/language';
import {IKbTab, InputSchema} from '@bloovo/web-core/ui';
import {ITranslateFunction, LANGUAGES_ABBREVIATION, LanguagesAbbreviations} from '@bloovo/web-core/models';
import {
	getEmailTemplateEnabledSchema,
	getEmailTemplateSubjectSchema,
	getEmailTemplateContentSchema,
	getCustomTemplateSchema,
	getDelayEnabledToggleSchema,
	getDelaySchema,
	getAutomatedEmailToggleSchema,
	getEmailTimingSchema,
	getReferencePointSchema
} from '@settings/_lib/utils/alert-templates/email-template-details.schema';
import {AlertTemplatesTabValues} from '@settings/_lib/models/alert-templates/alert-templates.type';

const getDefaultTemplateValues = (): IEmailTemplateFields => ({
	subject: '',
	content: '',
	sms_content: '',
	notification_title: '',
	notification_content: ''
});

export const getDefaultAutomatedEmailConfigsValues = (): IEmailTemplateFormData['schedule_email_config'] => ({
	when: '',
	reference_point: '',
	days: 0,
	hours: 0
});

export const getDefaultEmailTemplateFormValues = (): IEmailTemplateFormData => ({
	email_enabled: true,
	sms_enabled: false,
	notification_enabled: false,
	name: '',
	action: '',
	delay_enabled: false,
	delay: '',
	schedule_email_enabled: false,
	schedule_email_config: getDefaultAutomatedEmailConfigsValues(),
	EN: getDefaultTemplateValues(),
	AR: getDefaultTemplateValues()
});

const getTranslationByLanguage = <T>({
	translations,
	languageCode
}: {
	translations: Record<string, T> | undefined;
	languageCode: string;
}): T | Record<string, never> => {
	if (!translations) return {};

	return translations[languageCode] || {};
};

export const extractEmailTranslation = ({
	template,
	languageCode
}: {
	template: IEmailTemplate;
	languageCode: string;
}): {subject: string; content: string} => {
	const translation = getTranslationByLanguage<IAlertTemplatesTranslation>({
		translations: template.translations as Record<string, IAlertTemplatesTranslation>,
		languageCode
	});

	return {
		subject: translation.subject,
		content: translation.content
	};
};

export const extractSmsTranslation = ({
	template,
	languageCode
}: {
	template: IEmailTemplate;
	languageCode: string;
}): {sms_content: string} => {
	const translation = getTranslationByLanguage<IAlertTemplatesTranslation>({
		translations: template.sms_translations as Record<string, IAlertTemplatesTranslation>,
		languageCode
	});

	return {
		sms_content: translation.sms_content
	};
};

export const extractNotificationTranslation = ({
	template,
	languageCode
}: {
	template: IEmailTemplate;
	languageCode: string;
}): {notification_title: string; notification_content: string} => {
	const translation = getTranslationByLanguage<IAlertTemplatesTranslation>({
		translations: template.notification_translations as Record<string, IAlertTemplatesTranslation>,
		languageCode
	});

	return {
		notification_title: translation.notification_title,
		notification_content: translation.notification_content
	};
};

const extractLanguageFields = ({
	template,
	languageCode
}: {
	template: IEmailTemplate;
	languageCode: LanguagesAbbreviations;
}): IEmailTemplateFields => {
	const {subject, content} = extractEmailTranslation({template, languageCode});
	const {sms_content} = extractSmsTranslation({template, languageCode});
	const {notification_title, notification_content} = extractNotificationTranslation({template, languageCode});

	return {
		subject: subject ?? '',
		content: content ?? '',
		sms_content: sms_content ?? '',
		notification_title: notification_title ?? '',
		notification_content: notification_content ?? ''
	};
};

/** Extracts form data from template for all languages */
export const extractTemplateFormData = ({
	template,
	languageTabs = []
}: {
	template: IEmailTemplate;
	languageTabs?: IKbTab[];
}): IEmailTemplateFormData => {
	const {
		schedule_email_config: config,
		email_enabled,
		sms_enabled,
		notification_enabled,
		name,
		action,
		delay,
		schedule_email_enabled
	} = template;

	let formData: IEmailTemplateFormData = {
		email_enabled: email_enabled ?? true,
		sms_enabled: sms_enabled ?? false,
		notification_enabled: notification_enabled ?? false,
		name: name,
		action: action ?? '',
		delay_enabled: Boolean(delay),
		delay: delay ? String(delay) : '',
		schedule_email_enabled: schedule_email_enabled ?? false,
		schedule_email_config: {
			when: config?.when ?? '',
			reference_point: config?.reference_point ?? '',
			days: config?.days ?? 0,
			hours: config?.hours ?? 0
		}
	};

	languageTabs?.forEach((tab) => {
		const langCode = tab.value as LANGUAGES_ABBREVIATION;
		(formData[langCode] as IEmailTemplateFields) = extractLanguageFields({
			template,
			languageCode: langCode as LANGUAGES_ABBREVIATION
		});
	});

	return formData;
};

/** Converts languages array to tab options format */
export const formatLanguagesAsTabs = ({languages}: {languages: ILanguage[]}): {label: string; value: string}[] => {
	return languages.map(({native_name, abbreviation}) => ({
		label: native_name,
		value: abbreviation.toUpperCase()
	}));
};

/** Formats template variables with ${} wrapper */
export const formatTemplateVariables = ({variables}: {variables: string[] | undefined}): string[] => {
	if (!variables?.length) return [];

	return variables.map((variable) => `\${${variable}}`);
};

/** Builds the input schema array for email template form based on context */
export const buildEmailTemplateInputSchema = ({
	t,
	locale,
	alertType,
	selectedLanguage,
	isAddTemplateMode,
	isCustomTemplate = false,
	delayEnabled = true,
	scheduleEmailEnabled = true
}: {
	t: ITranslateFunction;
	locale: string;
	alertType: AlertTemplatesTabValues;
	selectedLanguage: string;
	isAddTemplateMode: boolean;
	isCustomTemplate?: boolean;
	delayEnabled?: boolean;
	scheduleEmailEnabled?: boolean;
}): InputSchema[] => {
	const schemas: InputSchema[] = [];
	// Include custom template fields for both creating and editing custom templates
	if (isAddTemplateMode || isCustomTemplate) {
		schemas.push(...getCustomTemplateSchema({t, locale}));
	}
	schemas.push(getEmailTemplateEnabledSchema({alertType}));
	const subjectSchema = getEmailTemplateSubjectSchema({t, alertType, selectedLanguage});
	if (subjectSchema) {
		schemas.push(subjectSchema);
	}
	schemas.push(getEmailTemplateContentSchema({t, alertType, selectedLanguage}));
	// Include delay and automated email configuration fields for validation if enabled
	schemas.push(getDelayEnabledToggleSchema());
	if (delayEnabled) {
		schemas.push(getDelaySchema({t}));
	}
	schemas.push(getAutomatedEmailToggleSchema({t}));
	if (scheduleEmailEnabled) {
		schemas.push(getEmailTimingSchema({t}));
		schemas.push(getReferencePointSchema({t}));
	}

	return schemas;
};

const buildCreatePayload = ({
	formData,
	languageTabs,
	defaultLanguage,
	checklistVariables
}: {
	formData: IEmailTemplateFormData;
	languageTabs: IKbTab[];
	defaultLanguage: LANGUAGES_ABBREVIATION;
	checklistVariables: string[];
}): Partial<IEmailTemplate> => {
	const {
		name,
		action,
		email_enabled,
		sms_enabled,
		notification_enabled,
		delay_enabled,
		delay,
		schedule_email_enabled
	} = formData;
	const {when, reference_point, days, hours} = formData.schedule_email_config;
	const translations: Record<string, Partial<IAlertTemplatesTranslation>> = {};
	const sms_translations: Record<string, Partial<IAlertTemplatesTranslation>> = {};
	const notification_translations: Record<string, Partial<IAlertTemplatesTranslation>> = {};
	const {subject, content, sms_content, notification_title, notification_content} =
		formData[defaultLanguage] || formData.EN || {};

	languageTabs.forEach((tab) => {
		const langKey = tab.value as LANGUAGES_ABBREVIATION;
		const langData = formData[langKey];
		if (langData) {
			const {subject, content, sms_content, notification_title, notification_content} = langData ?? {};
			if (subject && content) {
				translations[langKey] = {
					subject: subject,
					content: content
				};
			}
			if (sms_content) {
				sms_translations[langKey] = {
					sms_content: sms_content
				};
			}
			if (notification_title && notification_content) {
				notification_translations[langKey] = {
					notification_title: notification_title,
					notification_content: notification_content
				};
			}
		}
	});
	const payload: Partial<IEmailTemplate> = {
		name,
		action,
		category: 'custom_email',
		pre_defined: false,
		email_enabled,
		sms_enabled,
		notification_enabled,
		subject: subject,
		content: content,
		notification_title,
		notification_content,
		sms_content,
		enable_send_email: false,
		email_variables: checklistVariables,
		translations: translations as IAlertTemplatesTranslations,
		sms_translations: sms_translations as IAlertTemplatesTranslations,
		notification_translations: notification_translations as IAlertTemplatesTranslations,
		delay: delay_enabled ? Number(delay) : null,
		schedule_email_enabled
	};
	payload.schedule_email_config = schedule_email_enabled ? {when, reference_point, days, hours} : null;

	return payload;
};

// Generic helper function to build translations for any template type
const buildTranslations = (
	formData: IEmailTemplateFormData,
	languageTabs: IKbTab[],
	existingTranslations: Record<string, Partial<IAlertTemplatesTranslation>>,
	extractFields: (langData: IEmailTemplateFields) => Partial<IAlertTemplatesTranslation> | null
): Record<string, Partial<IAlertTemplatesTranslation>> => {
	const translations = {...existingTranslations};

	languageTabs.forEach((tab) => {
		const langKey = tab.value as LANGUAGES_ABBREVIATION;
		const langData = formData[langKey];
		if (langData) {
			const fields = extractFields(langData);
			if (fields) {
				translations[langKey] = {
					...translations[langKey],
					...fields
				};
			}
		}
	});

	return translations;
};

// Helper function to calculate delay value
const calculateDelay = (
	selectedTemplate: IEmailTemplate,
	delay_enabled: boolean,
	delay: number | string | null | undefined
): number | null => {
	return selectedTemplate.is_delay_hidden ? (selectedTemplate.delay ?? null) : delay_enabled ? Number(delay) : null;
};

// Helper function to update custom template fields
const updateCustomTemplateFields = (
	payload: Partial<IEmailTemplate>,
	selectedTemplate: IEmailTemplate,
	name: string,
	action: string
): void => {
	if (!selectedTemplate.pre_defined) {
		payload.name = name;
		payload.action = action;
	}
};

const buildEmailUpdatePayload = ({
	formData,
	selectedTemplate,
	languageTabs,
	defaultLanguage
}: {
	formData: IEmailTemplateFormData;
	selectedTemplate: IEmailTemplate;
	languageTabs: IKbTab[];
	defaultLanguage: LANGUAGES_ABBREVIATION;
}): Partial<IEmailTemplate> => {
	const {email_enabled, delay_enabled, delay, schedule_email_enabled, name, action} = formData;
	const {when, reference_point, days, hours} = formData.schedule_email_config;
	const defaultLangData: Partial<IEmailTemplateFields> = formData[defaultLanguage] || formData.EN || {};
	const translations = buildTranslations(
		formData,
		languageTabs,
		(selectedTemplate.translations as Record<string, Partial<IAlertTemplatesTranslation>>) || {},
		(langData: IEmailTemplateFields) =>
			langData?.subject && langData?.content ? {subject: langData.subject, content: langData.content} : null
	);
	const payload: Partial<IEmailTemplate> = {
		...selectedTemplate,
		email_enabled,
		subject: defaultLangData.subject || selectedTemplate.subject,
		content: defaultLangData.content || selectedTemplate.content,
		translations: translations as IAlertTemplatesTranslations,
		delay: calculateDelay(selectedTemplate, delay_enabled, delay),
		schedule_email_enabled
	};
	updateCustomTemplateFields(payload, selectedTemplate, name, action);
	payload.schedule_email_config = schedule_email_enabled ? {when, reference_point, days, hours} : null;

	return payload;
};

const buildSmsUpdatePayload = ({
	formData,
	selectedTemplate,
	languageTabs,
	defaultLanguage
}: {
	formData: IEmailTemplateFormData;
	selectedTemplate: IEmailTemplate;
	languageTabs: IKbTab[];
	defaultLanguage: LANGUAGES_ABBREVIATION;
}): Partial<IEmailTemplate> => {
	const {sms_enabled, delay_enabled, delay, name, action} = formData;
	const defaultLangData: Partial<IEmailTemplateFields> = formData[defaultLanguage] || formData.EN || {};
	const sms_translations = buildTranslations(
		formData,
		languageTabs,
		(selectedTemplate.sms_translations as Record<string, Partial<IAlertTemplatesTranslation>>) || {},
		(langData: IEmailTemplateFields) => (langData?.sms_content ? {sms_content: langData.sms_content} : null)
	);
	const payload: Partial<IEmailTemplate> = {
		...selectedTemplate,
		sms_enabled,
		sms_content: defaultLangData.sms_content || selectedTemplate.sms_content,
		sms_translations: sms_translations as IAlertTemplatesTranslations,
		delay: calculateDelay(selectedTemplate, delay_enabled, delay)
	};

	updateCustomTemplateFields(payload, selectedTemplate, name, action);

	return payload;
};

const buildNotificationUpdatePayload = ({
	formData,
	selectedTemplate,
	languageTabs,
	defaultLanguage
}: {
	formData: IEmailTemplateFormData;
	selectedTemplate: IEmailTemplate;
	languageTabs: IKbTab[];
	defaultLanguage: LANGUAGES_ABBREVIATION;
}): Partial<IEmailTemplate> => {
	const {notification_enabled, delay_enabled, delay, name, action} = formData;
	const defaultLangData: Partial<IEmailTemplateFields> = formData[defaultLanguage] || formData.EN || {};
	const notification_translations = buildTranslations(
		formData,
		languageTabs,
		(selectedTemplate.notification_translations as Record<string, Partial<IAlertTemplatesTranslation>>) || {},
		(langData: IEmailTemplateFields) =>
			langData?.notification_title && langData?.notification_content
				? {notification_title: langData.notification_title, notification_content: langData.notification_content}
				: null
	);
	const payload: Partial<IEmailTemplate> = {
		...selectedTemplate,
		notification_enabled,
		notification_title: defaultLangData.notification_title || selectedTemplate.notification_title,
		notification_content: defaultLangData.notification_content || selectedTemplate.notification_content,
		notification_translations: notification_translations as IAlertTemplatesTranslations,
		delay: calculateDelay(selectedTemplate, delay_enabled, delay)
	};
	updateCustomTemplateFields(payload, selectedTemplate, name, action);

	return payload;
};

export const buildEmailTemplatePayload = ({
	formData,
	selectedTemplate,
	alertType,
	isAddTemplateMode,
	languageTabs,
	defaultLanguage,
	checklistVariables = []
}: {
	formData: IEmailTemplateFormData;
	selectedTemplate: IEmailTemplate | null;
	selectedLanguage: string;
	alertType: AlertTemplatesTabValues;
	isAddTemplateMode: boolean;
	languageTabs: IKbTab[];
	defaultLanguage: LANGUAGES_ABBREVIATION;
	checklistVariables?: string[];
}): Partial<IEmailTemplate> => {
	if (isAddTemplateMode) {
		return buildCreatePayload({formData, languageTabs, defaultLanguage, checklistVariables});
	}
	if (!selectedTemplate) {
		return {};
	}
	if (alertType === 'sms-templates') {
		return buildSmsUpdatePayload({formData, selectedTemplate, languageTabs, defaultLanguage});
	}
	if (alertType === 'notifications-templates') {
		return buildNotificationUpdatePayload({formData, selectedTemplate, languageTabs, defaultLanguage});
	}

	return buildEmailUpdatePayload({formData, selectedTemplate, languageTabs, defaultLanguage});
};
