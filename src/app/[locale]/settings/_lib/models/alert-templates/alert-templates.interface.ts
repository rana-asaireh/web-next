import {FormActionHandlers} from '@core-adapter/_lib/model/form.type';
import {Errors, ITranslateFunction} from '@bloovo/web-core/models';
import {IKbListCardItem, IKbListSecondaryCardActions, InputSchema, ITranslations} from '@bloovo/web-core/ui';
import {UseFormReturn} from 'react-hook-form';

export interface IScheduleEmailConfig {
	when: string;
	reference_point: string;
	days: number;
	hours: number;
}

export interface ICreatedBy {
	type: string;
	_id: string;
	first_name: string;
	middle_name: string;
	last_name: string;
	full_name: string;
}

export interface IAlertTemplatesTranslation {
	name: string;
	subject: string;
	content: string;
	notification_content: string;
	notification_title: string;
}

export interface IAlertTemplatesTranslations {
	[key: string]: IAlertTemplatesTranslation;
	EN: IAlertTemplatesTranslation;
	AR: IAlertTemplatesTranslation;
}

export interface IDateTimeCounterBase {
	initialDays?: number;
	initialHours?: number;
	onClose: () => void;
	onSubmit: (values: {days: number; hours: number}) => void;
}

export interface IEmailTemplate {
	_id: string;
	email_enabled: boolean;
	email_variables: string[];
	sms_enabled: boolean;
	category: string;
	name: string;
	lang?: string;
	subject: string;
	content: string;
	notification_content: string;
	notification_enabled: boolean;
	notification_title: string;
	created_at: string;
	updated_at: string;
	translations: ITranslations;
	pre_defined: boolean;
	created_by: ICreatedBy;
	updated_by: ICreatedBy;
	deleted: boolean;
	updatedAt?: string;
	notification_translations: IAlertTemplatesTranslations;
	sms_content: string;
	sms_translations: IAlertTemplatesTranslations;
	is_delay?: boolean;
	is_delay_hidden?: boolean;
	delay?: number | null;
	action?: string;
	schedule_email_enabled?: boolean;
	schedule_email_config?: IScheduleEmailConfig;
	enable_send_email?: boolean;
	dateTime?: string;
}

export interface IEmailsTemplates {
	agency_emails: IEmailTemplate[];
	job_application_emails: IEmailTemplate[];
	inviews: IEmailTemplate[];
	sla_reminders: IEmailTemplate[];
	recruiter_assignment_email: IEmailTemplate[];
	user_emails: IEmailTemplate[];
	job_post_offer_emails: IEmailTemplate[];
	multi_employers_emails: IEmailTemplate[];
	job_applications: IEmailTemplate[];
	share_profile: IEmailTemplate[];
	job_post_emails: IEmailTemplate[];
	notification_on_publish: IEmailTemplate[];
	offer_approval: IEmailTemplate[];
	candidate_dashboard_emails: IEmailTemplate[];
	general: IEmailTemplate[];
}

export interface IEmailTemplateLanguageFields {
	subject: string;
	content: string;
	sms_content: string;
	notification_title: string;
	notification_content: string;
}

export interface IEmailTemplateFormData {
	email_enabled: boolean;
	sms_enabled: boolean;
	notification_enabled: boolean;
	name: string;
	action: string;
	delay_enabled: boolean;
	delay: string;
	schedule_email_enabled: boolean;
	schedule_email_config: IScheduleEmailConfig;
	EN: IEmailTemplateLanguageFields;
	AR: IEmailTemplateLanguageFields;
}

export interface IStageAction {
	_id: string;
	name: string;
	translations: ITranslations;
	created_at: string;
	updated_at: string;
}
export interface IEmailTemplateDetailsProps {
	selectedTemplate: IEmailTemplate | null;
	usageType: string;
	isCreating: boolean;
}

export interface IEmailTemplatePreviewProps {
	subject: string;
	content: string;
	onExitPreview: () => void;
	isCustom: boolean;
	layoutContent?: string;
}

export interface IDateTimeCounterModalProps extends IDateTimeCounterBase {
	opened: boolean;
}
export interface IUseEmailTemplateFormActionsProps {
	usageType: string;
	selectedLanguage: string;
	onReset: () => void;
}

export interface IUseEmailTemplatePreviewProps {
	subject: string;
	content: string;
	isCustom: boolean;
	layoutContent?: string;
	t: ITranslateFunction;
}

export type IUseDateTimeCounterModalProps = IDateTimeCounterBase;
export interface IUseSelectedTemplate {
	selectedTemplate: IEmailTemplate | null;
	isCreating: boolean;
	setSelectedTemplate: (template: IEmailTemplate | null) => void;
	handleTemplateSelect: (template: IEmailTemplate) => void;
	clearSelectedTemplate: () => void;
	startCreating: () => void;
	stopCreating: () => void;
}

export interface IUseEmailTemplateForm {
	methods: UseFormReturn<IEmailTemplateFormData>;
	selectedLanguage: string;
	languageTabs: {label: string; value: string}[];
	isLoadingLanguages: boolean;
	templateVariables: string[];
	isSubmitting: boolean;
	inputSchema: InputSchema[];
	enabledSchema: InputSchema;
	customTemplateSchema: InputSchema[];
	delayEnabledToggleSchema: InputSchema;
	delaySchema: InputSchema;
	automatedEmailToggleSchema: InputSchema;
	emailTimingSchema: InputSchema;
	referencePointSchema: InputSchema;
	isPreviewOpen: boolean;
	previewData: {subject: string; content: string};
	isCustomTemplate: boolean;
	layoutContent: string | undefined;
	isDelayShown: boolean;
	delayEnabled: boolean;
	scheduleEmailEnabled: boolean;
	emailScheduleLabel: string;
	error: Errors | null;
	setSelectedLanguage: (language: string) => void;
	onSubmit: (data: IEmailTemplateFormData) => Promise<void>;
	onReset: () => void;
	onPreview: () => void;
	onExitPreview: () => void;
	onDateTimeSubmit: (values: {days: number; hours: number}) => void;
}

export interface IUseAlertTemplates {
	emailTemplates: IEmailsTemplates | undefined;
	customTemplates: IEmailsTemplates | undefined;
	isLoadingEmailTemplates: boolean;
	isLoadingCustomTemplates: boolean;
	emailTemplatesError: Errors | null;
	customTemplatesError: Errors | null;
}

export interface IUseCustomEmailTemplatesActions {
	requiredPermissions: IKbListSecondaryCardActions['requiredPermissions'];
	buildTemplateActionsItem: (template: IEmailTemplate) => IKbListSecondaryCardActions['item'];
	handleCustomEmailActions: (params: {actionType: string; item: IKbListCardItem}) => Promise<void>;
	handleEmailTemplateActions: (params: {id?: string}) => FormActionHandlers;
}

export interface IUseEmailTemplateFormActions {
	subjectSchema: InputSchema | null;
	contentSchema: InputSchema;
	isResetModalOpen: boolean;
	openResetModal: () => void;
	closeResetModal: () => void;
	handleResetConfirm: () => void;
}

export interface IUseEmailTemplatePreview {
	displaySubject: string;
	displayContent: string;
	processedLayoutContent: string | null;
}

export interface IUseDateTimeCounterModal {
	days: number;
	hours: number;
	handleSubmit: () => void;
	handleClose: () => void;
	incrementDays: () => void;
	decrementDays: () => void;
	incrementHours: () => void;
	decrementHours: () => void;
}
