import {useState, useEffect} from 'react';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useLanguages} from '@settings/_lib/hooks/use-languages';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {showSuccessToast, showDangerToast} from '@bloovo/web-core/utils';
import {Errors, ITranslateFunction, LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import {
	IEmailTemplate,
	IEmailTemplateFormData,
	IEmailTemplateVariable,
	IUseEmailTemplateForm
} from '@settings/_lib/models/alert-templates/alert-templates.interface';
import {
	getEmailTemplateEnabledSchema,
	getCustomTemplateSchema,
	getDelayEnabledToggleSchema,
	getDelaySchema,
	getAutomatedEmailToggleSchema,
	getEmailTimingSchema,
	getReferencePointSchema
} from '@settings/_lib/utils/alert-templates/email-template-details.schema';
import {
	getDefaultEmailTemplateFormValues,
	getDefaultAutomatedEmailConfigsValues,
	extractTemplateFormData,
	formatLanguagesAsTabs,
	formatTemplateVariables,
	buildEmailTemplateInputSchema,
	buildEmailTemplatePayload
} from '@settings/_lib/utils/alert-templates/alert-templates';
import {ALERT_TEMPLATES_USAGE_TAB_VALUES} from '@settings/_lib/constants/alert-templates.constant';
import {ALERT_TEMPLATES_API_LINKS} from '@settings/_lib/constants/api';
import {useAlertTemplates} from '@settings/_lib/hooks/alert-templates/use-alert-templates';
import {useCustomEmailTemplatesActions} from '@settings/_lib/hooks/alert-templates/use-custom-email-templates-actions';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {useLocale} from 'next-intl';
import {useWatch} from 'react-hook-form';
import {AlertTemplatesTabValues} from '@settings/_lib/models/alert-templates/alert-templates.type';

export const useEmailTemplateForm = ({
	selectedTemplate,
	alertType,
	isAddTemplateMode = false,
	hasCreated = false,
	setHasCreated,
	t
}: {
	selectedTemplate: IEmailTemplate | null;
	alertType: AlertTemplatesTabValues;
	isAddTemplateMode?: boolean;
	hasCreated?: boolean;
	setHasCreated?: (value: boolean) => void;
	t: ITranslateFunction;
}): IUseEmailTemplateForm => {
	const locale = useLocale().toUpperCase();
	const {languages, isLoading: isLoadingLanguages, defaultLanguage} = useLanguages();
	const {emailTemplates} = useAlertTemplates();
	const {handleEmailTemplateActions} = useCustomEmailTemplatesActions();
	const [selectedLanguage, setSelectedLanguage] = useState<string>('EN');
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [isPreviewOpen, setIsPreviewOpen] = useState(false);
	const [previewData, setPreviewData] = useState<{subject: string; content: string}>({subject: '', content: ''});
	const [error, setError] = useState<Errors | null>(null);

	// Determine if template is custom (non-predefined) - creating new templates are custom
	const isCustomTemplate = isAddTemplateMode || !selectedTemplate?.pre_defined;

	// Fetch variables for custom templates from the email-templates/variables endpoint
	const {data: emailTemplateVariablesData} = useKbFetch<IEmailTemplateVariable[]>({
		url: ALERT_TEMPLATES_API_LINKS.EMAIL_TEMPLATE_VARIABLES,
		shouldHitApi: isCustomTemplate
	});
	const emailTemplateVariables = emailTemplateVariablesData?.map((variable) => variable.name);

	// Fetch checklist variables for custom templates
	const {data: checklistVariables} = useKbFetch<string[]>({
		url: ALERT_TEMPLATES_API_LINKS.CHECKLIST_VARIABLES,
		shouldHitApi: isCustomTemplate
	});

	// Get layout content from the general category's layout template
	const layoutTemplate = emailTemplates?.general?.find((template) => template.name === 'layout');
	const layoutContent = layoutTemplate?.content;

	const [toggles, setToggles] = useState({
		delay_enabled: selectedTemplate?.is_delay ?? false,
		schedule_email_enabled: selectedTemplate?.schedule_email_enabled ?? false
	});

	// Build form schemas based on usage type and selected language
	const inputSchema = buildEmailTemplateInputSchema({
		t,
		locale,
		alertType,
		selectedLanguage,
		isAddTemplateMode,
		isCustomTemplate,
		delayEnabled: toggles.delay_enabled,
		scheduleEmailEnabled: toggles.schedule_email_enabled
	});
	const enabledSchema = getEmailTemplateEnabledSchema({alertType});
	const customTemplateSchema = getCustomTemplateSchema({t, locale});
	const delayEnabledToggleSchema = getDelayEnabledToggleSchema();
	const delaySchema = getDelaySchema({t});
	const automatedEmailToggleSchema = getAutomatedEmailToggleSchema({t});
	const emailTimingSchema = getEmailTimingSchema({t});
	const referencePointSchema = getReferencePointSchema({t});
	const methods = useZodForm<IEmailTemplateFormData>({
		inputSchema
	});

	// Watch toggles and update local state to trigger schema rebuild
	const watchedDelayEnabled = useWatch({control: methods.control, name: 'delay_enabled'});
	const watchedScheduleEmailEnabled = useWatch({control: methods.control, name: 'schedule_email_enabled'});

	useEffect(() => {
		setToggles({
			delay_enabled: !!watchedDelayEnabled,
			schedule_email_enabled: !!watchedScheduleEmailEnabled
		});
	}, [watchedDelayEnabled, watchedScheduleEmailEnabled]);

	// Determine if delay section should be shown based on template properties
	const isDelayShown = Boolean(selectedTemplate?.is_delay && !selectedTemplate?.is_delay_hidden);

	// Watch delay_enabled for conditional rendering
	const delayEnabled = useWatch({control: methods.control, name: 'delay_enabled'});
	const scheduleEmailEnabled = useWatch({control: methods.control, name: 'schedule_email_enabled'});

	// Format languages for tab display
	const languageTabs = formatLanguagesAsTabs({languages});

	// For custom templates (add/edit), combine email-templates/variables and checklist variables
	// For predefined templates, use the template's own email_variables
	const combinedVariables = isCustomTemplate
		? Array.from(new Set([...(emailTemplateVariables || []), ...(checklistVariables || [])]))
		: selectedTemplate?.email_variables || [];

	const templateVariables = formatTemplateVariables({variables: combinedVariables});

	// Helper to get form data based on selected template
	const getFormData = (): IEmailTemplateFormData =>
		selectedTemplate
			? extractTemplateFormData({template: selectedTemplate, languageTabs})
			: getDefaultEmailTemplateFormValues();

	// Set default language on initial load
	useEffect(() => {
		if (defaultLanguage) {
			setSelectedLanguage(defaultLanguage.abbreviation.toUpperCase());
		}
	}, [defaultLanguage]);

	// Handle delay toggle: reset newly entered data or restore original data
	useEffect(() => {
		if (delayEnabled && selectedTemplate?.delay) {
			methods.setValue('delay', String(selectedTemplate.delay));
		} else if (!delayEnabled && !selectedTemplate?.delay) {
			methods.setValue('delay', '');
		}
	}, [delayEnabled, selectedTemplate, methods]);

	// Handle schedule toggle: reset newly entered data or restore original template data
	useEffect(() => {
		if (scheduleEmailEnabled && selectedTemplate?.schedule_email_config) {
			methods.setValue('schedule_email_config', {...selectedTemplate.schedule_email_config});
		} else if (!scheduleEmailEnabled && !selectedTemplate?.schedule_email_enabled) {
			methods.setValue('schedule_email_config', getDefaultAutomatedEmailConfigsValues());
		}
	}, [scheduleEmailEnabled, selectedTemplate, methods]);

	// Reset form when template changes or when creating new template
	useEffect(() => {
		if (hasCreated) return;
		methods.reset({...getFormData()});
		setIsPreviewOpen(false);
		setError(null);
		setIsSubmitting(false);
	}, [selectedTemplate, isAddTemplateMode, hasCreated, languages, alertType]);

	const successMessages: Record<string, string> = {
		create: t('template_created_successfully'),
		update: t('template_updated_successfully')
	};

	const onSubmit = async (data: IEmailTemplateFormData): Promise<void> => {
		setIsSubmitting(true);
		setError(null);

		try {
			const payload = buildEmailTemplatePayload({
				formData: data,
				selectedTemplate,
				selectedLanguage,
				alertType,
				isAddTemplateMode,
				languageTabs,
				defaultLanguage: defaultLanguage?.abbreviation.toUpperCase() as LANGUAGES_ABBREVIATION,
				checklistVariables: combinedVariables
			});

			const actions = handleEmailTemplateActions({
				id: selectedTemplate?._id,
				alertType
			});

			if (isAddTemplateMode) {
				await actions.create(payload);
			} else {
				await actions.update(payload);
			}
			await revalidateByBaseApiKeys({
				keysToRevalidate: [
					ALERT_TEMPLATES_API_LINKS.CUSTOM_TEMPLATES,
					ALERT_TEMPLATES_API_LINKS.EMAIL_TEMPLATES
				]
			});

			showSuccessToast({
				message: isAddTemplateMode ? successMessages.create : successMessages.update
			});

			if (isAddTemplateMode) {
				setHasCreated?.(true);
			}
		} catch (error) {
			const apiError = error as Errors;
			const errorMessage = apiError?.errors?.[0]?.error?.message;
			if (errorMessage) {
				showDangerToast({message: errorMessage});
			}
			setError(apiError);
		} finally {
			setIsSubmitting(false);
		}
	};

	const onReset = (): void => {
		methods.reset(getFormData());
	};

	const onPreview = (): void => {
		const langKey = selectedLanguage as LANGUAGES_ABBREVIATION;
		const {subject, content, notification_title, notification_content} = methods.getValues()[langKey] || {};
		const isNotification = alertType === ALERT_TEMPLATES_USAGE_TAB_VALUES.NOTIFICATIONS_TEMPLATES;

		setPreviewData({
			subject: (isNotification ? notification_title : subject) ?? '',
			content: (isNotification ? notification_content : content) ?? ''
		});
		setIsPreviewOpen(true);
	};

	const onExitPreview = (): void => {
		setIsPreviewOpen(false);
	};

	/** Handles date time counter modal submission */
	const onDateTimeSubmit = (values: {days: number; hours: number}): void => {
		methods.setValue('schedule_email_config.days', values.days);
		methods.setValue('schedule_email_config.hours', values.hours);
	};

	return {
		methods,
		selectedLanguage,
		languageTabs,
		isLoadingLanguages,
		templateVariables,
		isSubmitting,
		inputSchema,
		enabledSchema,
		customTemplateSchema,
		delayEnabledToggleSchema,
		delaySchema,
		automatedEmailToggleSchema,
		emailTimingSchema,
		referencePointSchema,
		isPreviewOpen,
		previewData,
		isCustomTemplate,
		layoutContent,
		isDelayShown,
		delayEnabled,
		error,
		setSelectedLanguage,
		onSubmit,
		onReset,
		onPreview,
		onExitPreview,
		onDateTimeSubmit
	};
};
