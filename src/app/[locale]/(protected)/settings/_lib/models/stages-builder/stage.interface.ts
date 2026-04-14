import {FieldValues} from 'react-hook-form';
import {FormActionHandlers} from '@core-adapter/_lib/model/form.type';
import {IElasticResponse, IKbListCardItem, InputSchema} from '@bloovo/web-core/ui';
import {ITranslations} from '@bloovo/web-core/ui';
import {UseFormReturn} from 'react-hook-form';
import {IApplicationStage} from '@jobs/_lib/models/application-stages.interface';
import {Errors} from '@bloovo/web-core/models';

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
	stageTemplateActions: ({id}: {id?: string}) => FormActionHandlers & {
		copy: (payload: FieldValues) => Promise<void>;
	};
	openCreateModal: () => void;
	closeCreateModal: () => void;
	openCopyModal: () => void;
	closeCopyModal: () => void;
	handleDeleteClick: (params: {actionType: string; item: IKbListCardItem}) => Promise<void>;
	handleEditClick: (stage: IStageTemplate) => void;
}

export interface IStageTemplateNameFormModalProps {
	actionType: 'create' | 'update' | 'copy';
	opened: boolean;
	onClose: () => void;
	template?: IStageTemplate;
	onTemplateUpdated?: () => void;
}

export interface IStageTemplateFormProps {
	methods: UseFormReturn<IStageTemplateFormValues>;
	onSubmit: (values: IStageTemplateFormValues) => Promise<void>;
	inputSchemas: InputSchema[];
	isLoadingLanguages: boolean;
}

export interface IUseStageTemplateFormParams {
	isOpenTemplateModal: boolean;
	template?: IStageTemplate;
	onClose: () => void;
	actionType: ISubmitStageTemplateArgs['actionType'];
	submitStageTemplate: (args: ISubmitStageTemplateArgs) => Promise<void>;
}

export interface IStagesListItem extends IApplicationStage, Omit<IKbListCardItem, 'translations'> {
	translations: ITranslations;
}

export interface IStagesListResponse extends IElasticResponse {
	docs: IStagesListItem[];
}

export interface IStagesListItemProps {
	stage: IStagesListItem;
	stageOrder: number;
	isDragging?: boolean;
	onDelete: (params: {actionType: string; item: IKbListCardItem}) => Promise<void>;
	templateId?: string;
}

export interface IStagesListProps {
	orderedStages: IStagesListItem[];
	handleReorder: (items: IStagesListItem[]) => void;
	handleDeleteStage: (params: {actionType: string; item: IKbListCardItem}) => Promise<void>;
	templateId?: string;
}

export interface IUseStagesListReturn {
	stagesData?: IStagesListResponse;
	isLoading: boolean;
	error?: Errors | null;
}

export interface IUseStagesListActionsReturn {
	orderedStages: IStagesListItem[];
	handleDeleteStage: (params: {actionType: string; item: IKbListCardItem}) => Promise<void>;
	handleReorder: (items: IStagesListItem[]) => void;
}
