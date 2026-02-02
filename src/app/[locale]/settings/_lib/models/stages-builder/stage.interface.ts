import {FormActionHandlers} from '@core-adapter/_lib/model/form.type';
import {IElasticResponse, IKbListCardItem} from '@bloovo/web-core/ui';
import {FieldValues} from 'react-hook-form';

export interface IStageTemplate extends IKbListCardItem {
	deleted: boolean;
	deletable: boolean;
	created_at?: string | Date;
	stages?: Record<string, unknown>[];
}

export interface IStagesTemplateList extends IElasticResponse {
	docs: IStageTemplate[];
}

export interface IStageCardTemplateProps {
	template: IStageTemplate;
}

export interface IStageTemplateFormValues {
	translations: {
		AR: {
			name: string;
		};
		EN: {
			name: string;
		};
	};
	name: string;
	stages?: Record<string, unknown>[];
}

export interface ISubmitStageTemplateArgs {
	actionType: keyof FormActionHandlers | 'copy';
	payload: FieldValues & {_id?: string; name: string};
	closeModal?: () => void;
	resetForm?: () => void;
}

export interface IUseStageTemplateActionsReturn {
	isLoadingSubmitStageTemplate?: boolean;
	isOpenTemplateModal: boolean;
	selectedTemplate?: IStageTemplate;
	isOpenCopyModal: boolean;
	selectedTemplateForCopy?: IStageTemplate;
	submitStageTemplate: (args: ISubmitStageTemplateArgs) => Promise<void>;
	stageTemplateActions: ({id}: {id?: string}) => FormActionHandlers;
	handleCreateClick: () => void;
	handleCloseModal: () => void;
	handleCloseCopyModal: () => void;
	handleDeleteClick: (params: {actionType: string; item: IKbListCardItem}) => Promise<void>;
	handleEditClick: (stage: IStageTemplate) => void;
	handleCopyClick: (template: IStageTemplate) => void;
}

export interface IStageTemplateModalCreateProps {
	isOpenTemplateModal: boolean;
	modalTitle: string;
	submitLabel: string;
	onClose: () => void;
}

export interface IStageTemplateModalCopyProps {
	isOpenTemplateModal: boolean;
	template?: IStageTemplate;
	modalTitle: string;
	submitLabel: string;
	onClose: () => void;
}
