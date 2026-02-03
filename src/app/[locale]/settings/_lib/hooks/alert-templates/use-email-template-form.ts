import {useState, useEffect} from 'react';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useLanguages} from '@settings/_lib/hooks/use-languages';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {showSuccessToast} from '@bloovo/web-core/utils';
import {Errors, ITranslateFunction, LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import {
	IEmailTemplate,
	IEmailTemplateFormData,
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
	getEmailTemplateEmptyFormData,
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

export const useEmailTemplateForm = ({
	selectedTemplate,
	usageType,
	isCreating = false,
	t
}: {
	selectedTemplate: IEmailTemplate | null;
	usageType: string;
	isCreating?: boolean;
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
	const isCustomTemplate = isCreating || !selectedTemplate?.pre_defined;

	// Fetch checklist variables for custom templates
	const {data: checklistVariables} = useKbFetch<string[]>({
		url: ALERT_TEMPLATES_API_LINKS.CHECKLIST_VARIABLES,
		shouldHitApi: isCreating
	});

	// Get layout content from the general category's layout template
	const layoutTemplate = emailTemplates?.general?.find((template) => template.name === 'layout');
	const layoutContent = layoutTemplate?.content;

	// Build form schemas based on usage type and selected language
	const inputSchema = buildEmailTemplateInputSchema({
		t,
		locale,
		usageType,
		selectedLanguage,
		isCreating,
		isCustomTemplate
	});
	const enabledSchema = getEmailTemplateEnabledSchema({usageType});
	const customTemplateSchema = getCustomTemplateSchema({t, locale});
	const delayEnabledToggleSchema = getDelayEnabledToggleSchema({t});
	const delaySchema = getDelaySchema({t});
	const automatedEmailToggleSchema = getAutomatedEmailToggleSchema({t});
	const emailTimingSchema = getEmailTimingSchema({t});
	const referencePointSchema = getReferencePointSchema({t});

	const methods = useZodForm<IEmailTemplateFormData>({inputSchema});

	// Determine if delay section should be shown based on template properties
	const isDelayShown = Boolean(selectedTemplate?.is_delay && !selectedTemplate?.is_delay_hidden);

	// Watch delay_enabled for conditional rendering
	const delayEnabled = methods.watch('delay_enabled');

	// Watch schedule_email_enabled for conditional rendering
	const scheduleEmailEnabled = methods.watch('schedule_email_enabled');
	const scheduleEmailConfig = methods.watch('schedule_email_config');

	// Format email schedule label
	const emailScheduleLabel = scheduleEmailConfig
		? `${scheduleEmailConfig.days}d, ${scheduleEmailConfig.hours}hr`
		: '';

	// Format languages for tab display
	const languageTabs = formatLanguagesAsTabs({languages});

	// Format template variables for display - use checklist variables when creating, otherwise use template variables
	const templateVariables = isCreating
		? formatTemplateVariables({variables: checklistVariables || []})
		: formatTemplateVariables({variables: selectedTemplate?.email_variables});

	// Helper to get form data based on selected template
	const getFormData = (): IEmailTemplateFormData =>
		selectedTemplate ? extractTemplateFormData({template: selectedTemplate}) : getEmailTemplateEmptyFormData();

	// Set default language on initial load
	useEffect(() => {
		if (defaultLanguage) {
			setSelectedLanguage(defaultLanguage.abbreviation.toUpperCase());
		}
	}, [defaultLanguage]);

	// Reset form when template changes or when creating new template
	useEffect(() => {
		methods.reset(getFormData());
	}, [selectedTemplate, isCreating]);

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
				usageType,
				isCreating
			});

			const actions = handleEmailTemplateActions({id: selectedTemplate?._id});

			if (isCreating) {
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
				message: isCreating ? successMessages.create : successMessages.update
			});
		} catch (err) {
			setError(err as Errors);
		} finally {
			setIsSubmitting(false);
		}
	};

	const onReset = (): void => {
		methods.reset(getFormData());
	};

	const onPreview = (): void => {
		const langKey = selectedLanguage as LANGUAGES_ABBREVIATION;
		const {subject, content, notification_title, notification_content} = methods.getValues()[langKey];
		const isNotification = usageType === ALERT_TEMPLATES_USAGE_TAB_VALUES.NOTIFICATIONS_TEMPLATES;

		setPreviewData({
			subject: isNotification ? notification_title : subject,
			content: isNotification ? notification_content : content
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
		scheduleEmailEnabled,
		emailScheduleLabel,
		error,
		setSelectedLanguage,
		onSubmit,
		onReset,
		onPreview,
		onExitPreview,
		onDateTimeSubmit
	};
};
