import {FormActionHandlers} from '@core-adapter/_lib/model/form.type';
import {IElasticResponse, IKbListCardItem} from '@bloovo/web-core/ui';
import {FieldValues} from 'react-hook-form';

export interface IStageTemplate extends IKbListCardItem {
	deleted: boolean;
	deletable: boolean;
	created_at?: string | Date;
	translations: {
		EN?: {name: string};
		AR?: {name: string};
	};
	stages?: FieldValues;
}

export interface IStagesTemplateList extends IElasticResponse {
	docs: IStageTemplate[];
}

export interface IStageCardTemplateProps {
	template: IStageTemplate;
}

export interface IStageTemplateModalProps {
	template?: IStageTemplate;
	isOpenTemplateModal: boolean;
	modalTitle: string;
	submitLabel: string;
	onClose: () => void;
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
	stages?: FieldValues;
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
	submitStageTemplate: (args: ISubmitStageTemplateArgs) => Promise<void>;
	stageTemplateActions: ({id}: {id?: string}) => FormActionHandlers;
	handleCreateClick: () => void;
	handleCloseModal: () => void;
	handleDeleteClick: (params: {actionType: string; item: IKbListCardItem}) => Promise<void>;
	handleEditClick: (stage: IStageTemplate) => void;
	handleCopyClick: (template: IStageTemplate) => void;
}
