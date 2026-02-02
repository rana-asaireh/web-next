import {FormActionHandlers} from '@core-adapter/_lib/model/form.type';
import {IElasticResponse, IKbListCardItem} from '@bloovo/web-core/ui';
import {ITranslations} from '@bloovo/web-core/ui';
import {UseFormReturn} from 'react-hook-form';

export interface IStageTemplate extends IKbListCardItem {
	deleted: boolean;
	deletable: boolean;
	created_at?: string | Date;
}

export interface IStagesTemplateList extends IElasticResponse {
	docs: IStageTemplate[];
}

export interface IStageCardTemplateProps {
	template: IStageTemplate;
}

export interface IStageTemplateFormValues {
	translations: ITranslations;
	name: string;
	stages?: Record<string, unknown>[];
}

export interface ISubmitStageTemplatePayload extends Partial<IStageTemplateFormValues> {
	stage_template_id?: string;
	name: string;
}

export interface ISubmitStageTemplateArgs {
	actionType: keyof FormActionHandlers | 'copy';
	payload: ISubmitStageTemplatePayload;
	closeModal?: () => void;
	resetForm?: () => void;
}

export interface IUseStageTemplateActionsReturn {
	isLoadingSubmitStageTemplate?: boolean;
	isOpenCreateModal: boolean;
	isOpenCopyModal: boolean;
	submitStageTemplate: (args: ISubmitStageTemplateArgs) => Promise<void>;
	stageTemplateActions: ({id}: {id?: string}) => FormActionHandlers;
	openCreateModal: () => void;
	closeCreateModal: () => void;
	openCopyModal: () => void;
	closeCopyModal: () => void;
	handleDeleteClick: (params: {actionType: string; item: IKbListCardItem}) => Promise<void>;
	handleEditClick: (stage: IStageTemplate) => void;
}

export interface IStageTemplateModalCreateProps {
	isOpenCreateModal: boolean;
	modalTitle: string;
	submit: string;
	onClose: () => void;
}

export interface IStageTemplateModalCopyProps {
	isOpenTemplateModal: boolean;
	template?: IStageTemplate;
	modalTitle: string;
	submitLabel: string;
	onClose: () => void;
}

export interface IStageTemplateFormProps {
	methods: UseFormReturn<IStageTemplateFormValues>;
	onSubmit: (values: IStageTemplateFormValues) => Promise<void>;
}

export interface IUseStageTemplateFormParams {
	isOpenTemplateModal: boolean;
	actionType: ISubmitStageTemplateArgs['actionType'];
	submitStageTemplate: (args: ISubmitStageTemplateArgs) => Promise<void>;
	onClose: () => void;
	template?: IStageTemplate;
}

export interface IUseStageTemplateFormReturn {
	methods: UseFormReturn<IStageTemplateFormValues>;
	onSubmit: (values: IStageTemplateFormValues) => Promise<void>;
}
