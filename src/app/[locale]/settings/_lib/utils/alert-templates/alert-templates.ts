import {
	IEmailTemplate,
	IEmailTemplateFormData,
	IAlertTemplatesTranslation,
	IEmailTemplateFields
} from '@settings/_lib/models/alert-templates/alert-templates.interface';
import {ILanguage} from '@settings/_lib/models/language';
import {IKbTab, InputSchema} from '@bloovo/web-core/ui';
import {ITranslateFunction, LANGUAGES_ABBREVIATION, LanguagesAbbreviations} from '@bloovo/web-core/models';
import {
	getEmailTemplateEnabledSchema,
	getEmailTemplateSubjectSchema,
	getEmailTemplateContentSchema,
	getCustomTemplateSchema
} from '@settings/_lib/utils/alert-templates/email-template-details.schema';

const getDefaultTemplateValues = (): IEmailTemplateFields => ({
	subject: '',
	content: '',
	sms_content: '',
	notification_title: '',
	notification_content: ''
});

const getDefaultAutomatedEmailConfigsValues = () => ({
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

const extractLanguageFields = ({
	template,
	languageCode
}: {
	template: IEmailTemplate;
	languageCode: LanguagesAbbreviations;
}): IEmailTemplateFields => {
	const {subject, content} = getTranslationByLanguage<IAlertTemplatesTranslation>({
		translations: template.translations as Record<string, IAlertTemplatesTranslation>,
		languageCode
	});
	const {content: smsContent} = getTranslationByLanguage<IAlertTemplatesTranslation>({
		translations: template.sms_translations as Record<string, IAlertTemplatesTranslation>,
		languageCode
	});
	const {notification_title, notification_content} = getTranslationByLanguage<IAlertTemplatesTranslation>({
		translations: template.notification_translations as Record<string, IAlertTemplatesTranslation>,
		languageCode
	});

	return {
		subject: subject,
		content: content,
		sms_content: smsContent,
		notification_title: notification_title,
		notification_content: notification_content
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
	isCustomTemplate = false
}: {
	t: ITranslateFunction;
	locale: string;
	alertType: string;
	selectedLanguage: string;
	isAddTemplateMode: boolean;
	isCustomTemplate?: boolean;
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

	return schemas;
};

export const buildEmailTemplatePayload = ({
	formData,
	selectedTemplate,
	selectedLanguage,
	alertType,
	isAddTemplateMode
}: {
	formData: IEmailTemplateFormData;
	selectedTemplate: IEmailTemplate | null;
	selectedLanguage: string;
	alertType: string;
	isAddTemplateMode: boolean;
}): Partial<IEmailTemplate> => {
	const isNotification = alertType === 'notifications-templates';
	const langKey = selectedLanguage as keyof Pick<IEmailTemplateFormData, 'EN' | 'AR'>;
	const {content, subject, notification_content, notification_title} = formData[langKey] || {};
	const {name, action, email_enabled, notification_enabled, delay_enabled, delay, schedule_email_enabled} = formData;
	const {when, reference_point, days, hours} = formData.schedule_email_config;

	// Build schedule email config if enabled
	const scheduleEmailConfig = schedule_email_enabled ? {when, reference_point, days, hours} : undefined;

	// Calculate delay value
	const delayValue = delay_enabled ? Number(delay) : null;

	if (isAddTemplateMode) {
		// CREATE payload - only include necessary fields
		const createPayload: Partial<IEmailTemplate> = {
			name,
			action,
			category: 'custom_email',
			pre_defined: false,
			email_enabled,
			notification_enabled,
			enable_send_email: false,
			content,
			subject,
			dateTime: '',
			email_variables: selectedTemplate?.email_variables || [],
			translations: {
				[selectedLanguage]: {content, subject}
			},
			delay: delayValue,
			schedule_email_enabled
		};

		if (scheduleEmailConfig) {
			createPayload.schedule_email_config = scheduleEmailConfig;
		}

		return createPayload;
	}

	// UPDATE payload - spread existing template and update specific fields
	const payload: Partial<IEmailTemplate> = selectedTemplate ? {...selectedTemplate} : {};

	// Set pre_defined field - existing templates keep their value
	payload.pre_defined = selectedTemplate?.pre_defined ?? false;

	// For custom templates (non-predefined), update name and action fields
	if (selectedTemplate?.pre_defined === false) {
		payload.name = name;
		payload.action = action;
	}

	if (isNotification) {
		// Notification template payload
		payload.notification_enabled = notification_enabled;

		// Initialize notification_translations if needed
		if (!payload.notification_translations) {
			payload.notification_translations = {} as IEmailTemplate['notification_translations'];
		}

		// Update notification translations for selected language
		payload.notification_translations = {
			...payload.notification_translations,
			[selectedLanguage]: {
				...payload.notification_translations?.[selectedLanguage],
				notification_content: notification_content ?? '',
				notification_title: notification_title ?? ''
			}
		};
	} else {
		// Email template payload
		payload.email_enabled = email_enabled;

		// Initialize translations if needed
		if (!payload.translations) {
			payload.translations = {};
		}

		// Update translations for selected language
		const existingTranslation = payload.translations[selectedLanguage as keyof typeof payload.translations] || {};
		payload.translations = {
			...payload.translations,
			[selectedLanguage]: {
				...existingTranslation,
				content,
				subject
			}
		};
	}

	// Handle delay settings
	if (selectedTemplate?.is_delay_hidden) {
		// Keep original delay if hidden
		payload.delay = selectedTemplate.delay;
	} else {
		// Set delay based on toggle
		payload.delay = delayValue;
	}

	// Handle schedule email settings
	payload.schedule_email_enabled = schedule_email_enabled;
	if (scheduleEmailConfig) {
		payload.schedule_email_config = scheduleEmailConfig;
	}

	return payload;
};
