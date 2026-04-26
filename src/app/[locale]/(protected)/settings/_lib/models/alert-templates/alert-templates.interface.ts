import {FormActionHandlers} from '@core-adapter/_lib/model/form.type';
import {Errors, ITranslateFunction} from '@bloovo/web-core/models';
import {IKbListCardItem, IKbListSecondaryCardActions, InputSchema, ITranslations} from '@bloovo/web-core/ui';
import {FieldValues, UseFormReturn} from 'react-hook-form';
import {AlertTemplatesTabValues} from './alert-templates.type';

export interface IAuditMetadata {
	created_at: string;
	updated_at: string;
	created_by: ICreatedBy;
	updated_by: ICreatedBy;
}

export interface IEmailTemplateVariable {
	_id: string;
	name: string;
	description: string;
	deleted: boolean;
	__v: number;
	created_at: string;
	updated_at: string;
}
export interface ICommonEmailStatuses {
	email_enabled: boolean;
	sms_enabled: boolean;
	notification_enabled: boolean;
}
export interface IPreviewFields {
	subject: string;
	content: string;
	layoutContent?: string;
}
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
export interface IEmailTemplateFields {
	subject: string;
	content: string;
	sms_content: string;
	notification_title: string;
	notification_content: string;
}
export interface IAlertTemplatesTranslation extends IEmailTemplateFields {
	name: string;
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
export interface IEmailTemplate extends ICommonEmailStatuses, IAuditMetadata {
	_id: string;
	email_variables: string[];
	category: string;
	name: string;
	lang?: string;
	subject: string;
	content: string;
	notification_content: string;
	notification_title: string;
	translations: ITranslations;
	pre_defined: boolean;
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
	schedule_email_config?: IScheduleEmailConfig | null;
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
export interface IEmailTemplateFormData extends ICommonEmailStatuses {
	name: string;
	action: string;
	delay_enabled: boolean;
	delay: string;
	schedule_email_enabled: boolean;
	schedule_email_config: IScheduleEmailConfig;
	EN?: IEmailTemplateFields;
	AR?: IEmailTemplateFields;
}
export interface IStageAction extends IAuditMetadata {
	_id: string;
	name: string;
	translations: ITranslations;
}
export interface IEmailTemplateDetailsProps {
	selectedTemplate: IEmailTemplate | null;
	alertType: AlertTemplatesTabValues;
	isAddTemplateMode: boolean;
	onTemplateCreated?: (template: IEmailTemplate) => void;
}
export interface IEmailTemplatePreviewProps extends IPreviewFields {
	onExitPreview: () => void;
	isCustom: boolean;
}
export interface IDateTimeCounterModalProps extends IDateTimeCounterBase {
	opened: boolean;
}
export interface IUseEmailTemplateFormActionsProps {
	alertType: AlertTemplatesTabValues;
	selectedLanguage: string;
	onReset: () => void;
}
export interface IUseEmailTemplatePreviewProps extends IPreviewFields {
	isCustom: boolean;
	t: ITranslateFunction;
}

export type IUseDateTimeCounterModalProps = IDateTimeCounterBase;
export interface IUseSelectedTemplate {
	selectedTemplate: IEmailTemplate | null;
	isAddTemplateMode: boolean;
	setSelectedTemplate: (template: IEmailTemplate | null) => void;
	handleTemplateSelect: (template: IEmailTemplate) => void;
	clearSelectedTemplate: () => void;
	handleAddTemplate: () => void;
}
export interface AutomatedEmailConfigsProps {
	automatedEmailToggleSchema: InputSchema;
	emailTimingSchema: InputSchema;
	referencePointSchema: InputSchema;
	methods: UseFormReturn<IEmailTemplateFormData>;
	onDateTimeSubmit: (values: {days: number; hours: number}) => void;
}
export interface IUseEmailTemplateForm extends AutomatedEmailConfigsProps {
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
	isPreviewOpen: boolean;
	previewData: {subject: string; content: string};
	isCustomTemplate: boolean;
	layoutContent: string | undefined;
	isDelayShown: boolean;
	delayEnabled: boolean;
	error: Errors | null;
	setSelectedLanguage: (language: string) => void;
	onSubmit: (data: IEmailTemplateFormData) => Promise<void>;
	onReset: () => void;
	onPreview: () => void;
	onExitPreview: () => void;
}
export interface IUseAlertTemplates {
	emailTemplates: IEmailsTemplates | undefined;
	customTemplates: IEmailsTemplates | undefined;
	isLoadingEmailTemplates: boolean;
	isLoadingCustomTemplates: boolean;
	emailTemplatesError: Errors | null;
	customTemplatesError: Errors | null;
}
export type EmailTemplateFormActionHandlers = Omit<FormActionHandlers, 'create'> & {
	create: (payload: FieldValues) => Promise<IEmailTemplate>;
};
export interface IUseCustomEmailTemplatesActions {
	requiredPermissions: IKbListSecondaryCardActions['requiredPermissions'];
	buildTemplateActionsItem: (template: IEmailTemplate) => IKbListSecondaryCardActions['item'];
	handleCustomEmailActions: (params: {actionType: string; item: IKbListCardItem}) => Promise<void>;
	handleEmailTemplateActions: (params: {id?: string; alertType?: string}) => EmailTemplateFormActionHandlers;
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
export interface IUseAlertTemplatesMenu {
	activeTab: string;
	isEmailTemplatesTab: boolean;
	isResettingAll: boolean;
	isResetModalOpen: boolean;
	isCustomEmailsEnabled: boolean;
	isSmsEnabled: boolean;
	setActiveTab: (value: string) => void;
	toggleResetModal: () => void;
	resetAllEmailTemplates: ({t}: {t: ITranslateFunction}) => Promise<void>;
}
export interface IUseAutomatedEmailConfigs {
	isModalOpen: boolean;
	scheduleEmailEnabled: boolean;
	scheduleEmailConfig: IScheduleEmailConfig;
	emailScheduleLabel: string;
	openModal: () => void;
	closeModal: () => void;
	handleDateTimeSubmit: (values: {days: number; hours: number}) => void;
}
