import {
	IEmailTemplate,
	IEmailTemplateFormData,
	IAlertTemplatesTranslation,
	IEmailTemplateLanguageFields
} from '@settings/_lib/models/alert-templates/alert-templates.interface';
import {ILanguage} from '@settings/_lib/models/language';
import {InputSchema} from '@bloovo/web-core/ui';
import {ITranslateFunction, LanguagesAbbreviations} from '@bloovo/web-core/models';
import {
	getEmailTemplateEnabledSchema,
	getEmailTemplateSubjectSchema,
	getEmailTemplateContentSchema,
	getCustomTemplateSchema
} from '@settings/_lib/utils/alert-templates/email-template-details.schema';

/** Formats category key to readable name (e.g., "user_emails" -> "User Emails") */
export const formatEmailTemplateCategoryName = ({categoryKey}: {categoryKey: string}): string => {
	return categoryKey
		.split('_')
		.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
		.join(' ');
};

/** Returns empty language fields */
const getEmptyLanguageFields = (): IEmailTemplateLanguageFields => ({
	subject: '',
	content: '',
	sms_content: '',
	notification_title: '',
	notification_content: ''
});

/** Returns empty schedule email config */
const getEmptyScheduleEmailConfig = () => ({
	when: '',
	reference_point: '',
	days: 0,
	hours: 0
});

/** Returns empty form data with default values */
export const getEmailTemplateEmptyFormData = (): IEmailTemplateFormData => ({
	email_enabled: true,
	sms_enabled: false,
	notification_enabled: false,
	name: '',
	action: '',
	delay_enabled: false,
	delay: '',
	schedule_email_enabled: false,
	schedule_email_config: getEmptyScheduleEmailConfig(),
	EN: getEmptyLanguageFields(),
	AR: getEmptyLanguageFields()
});

/** Gets translation for specific language from translations object */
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

/** Extracts language-specific fields from template */
const extractLanguageFields = ({
	template,
	languageCode
}: {
	template: IEmailTemplate;
	languageCode: LanguagesAbbreviations;
}): IEmailTemplateLanguageFields => {
	const emailTranslation = getTranslationByLanguage<IAlertTemplatesTranslation>({
		translations: template.translations as Record<string, IAlertTemplatesTranslation>,
		languageCode
	});
	const smsTranslation = getTranslationByLanguage<IAlertTemplatesTranslation>({
		translations: template.sms_translations as Record<string, IAlertTemplatesTranslation>,
		languageCode
	});
	const notificationTranslation = getTranslationByLanguage<IAlertTemplatesTranslation>({
		translations: template.notification_translations as Record<string, IAlertTemplatesTranslation>,
		languageCode
	});

	// For English, fallback to default template values
	// For other languages, only use values from translation data
	const isDefaultLanguage = languageCode === 'EN';

	return {
		subject: emailTranslation.subject || (isDefaultLanguage ? template.subject : '') || '',
		content: emailTranslation.content || (isDefaultLanguage ? template.content : '') || '',
		sms_content: smsTranslation.content || (isDefaultLanguage ? template.sms_content : '') || '',
		notification_title:
			notificationTranslation.notification_title || (isDefaultLanguage ? template.notification_title : '') || '',
		notification_content:
			notificationTranslation.notification_content ||
			(isDefaultLanguage ? template.notification_content : '') ||
			''
	};
};

/** Extracts form data from template for all languages */
export const extractTemplateFormData = ({template}: {template: IEmailTemplate}): IEmailTemplateFormData => {
	return {
		email_enabled: template.email_enabled ?? true,
		sms_enabled: template.sms_enabled ?? false,
		notification_enabled: template.notification_enabled ?? false,
		name: template.name || '',
		action: template.action || '',
		delay_enabled: Boolean(template.delay),
		delay: template.delay ? String(template.delay) : '',
		schedule_email_enabled: template.schedule_email_enabled ?? false,
		schedule_email_config: {
			when: template.schedule_email_config?.when || '',
			reference_point: template.schedule_email_config?.reference_point || '',
			days: template.schedule_email_config?.days || 0,
			hours: template.schedule_email_config?.hours || 0
		},
		EN: extractLanguageFields({template, languageCode: 'EN'}),
		AR: extractLanguageFields({template, languageCode: 'AR'})
	};
};

/** Converts languages array to tab options format */
export const formatLanguagesAsTabs = ({languages}: {languages: ILanguage[]}): {label: string; value: string}[] => {
	return languages.map((lang) => ({
		label: lang.native_name,
		value: lang.abbreviation.toUpperCase()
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
	usageType,
	selectedLanguage,
	isCreating,
	isCustomTemplate = false
}: {
	t: ITranslateFunction;
	locale: string;
	usageType: string;
	selectedLanguage: string;
	isCreating: boolean;
	isCustomTemplate?: boolean;
}): InputSchema[] => {
	const schemas: InputSchema[] = [];

	// Include custom template fields for both creating and editing custom templates
	if (isCreating || isCustomTemplate) {
		schemas.push(...getCustomTemplateSchema({t, locale}));
	}

	schemas.push(getEmailTemplateEnabledSchema({usageType}));

	const subjectSchema = getEmailTemplateSubjectSchema({t, usageType, selectedLanguage});
	if (subjectSchema) {
		schemas.push(subjectSchema);
	}

	schemas.push(getEmailTemplateContentSchema({t, usageType, selectedLanguage}));

	return schemas;
};

/** Builds the API payload for email template create/update */
export const buildEmailTemplatePayload = ({
	formData,
	selectedTemplate,
	selectedLanguage,
	usageType,
	isCreating
}: {
	formData: IEmailTemplateFormData;
	selectedTemplate: IEmailTemplate | null;
	selectedLanguage: string;
	usageType: string;
	isCreating: boolean;
}): Partial<IEmailTemplate> => {
	const isNotification = usageType === 'NOTIFICATIONS_TEMPLATES';
	const langKey = selectedLanguage as keyof Pick<IEmailTemplateFormData, 'EN' | 'AR'>;
	const {content, subject, notification_content, notification_title} = formData[langKey];
	const {name, action, email_enabled, notification_enabled, delay_enabled, delay, schedule_email_enabled} = formData;
	const {when, reference_point, days, hours} = formData.schedule_email_config;

	// Build schedule email config if enabled
	const scheduleEmailConfig = schedule_email_enabled ? {when, reference_point, days, hours} : undefined;

	// Calculate delay value
	const delayValue = delay_enabled ? Number(delay) : null;

	if (isCreating) {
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
				notification_content,
				notification_title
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
