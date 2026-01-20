import {IElasticResponse, IKbListCardItem} from '@bloovo/web-core/ui';
import {FieldValues} from 'react-hook-form';
import {ActionsType} from '@users/_lib/models/users-group/users-group.types';
import {Errors} from '@bloovo/web-core/models';

export interface IJobTemplatesInterfaceList extends IElasticResponse {
	docs: IJobTemplates[];
}
export interface IJobTemplates extends IKbListCardItem {
	title: string;
	deleted: boolean;
	created_by: {
		at: string;
	};
}

export interface IJobTemplatesReturns {
	jobTemplatesData?: IJobTemplatesInterfaceList;
	isLoading: boolean;
	jobTemplatesError: Errors | null;
	jobTemplatesRequiredPermissions: {
		add: string[];
		deleteRestore: string[];
		edit: string[];
	};
	onClickEditButton: ({jobTemplateId}: {jobTemplateId: string}) => void;
	handleCreateDoc: () => void;
	onSubmit: ({formValue, actionType}: {formValue: FieldValues; actionType: ActionsType}) => Promise<void>;
	isSubmittingJobTemplates: boolean;
}

export interface IJobTemplatesActionsProps {
	queryString?: string;
	closeModal?: () => void;
}
export interface IJobTemplatesActionsReturns {
	onSubmit: ({formValue, actionType}: {formValue: FieldValues; actionType: ActionsType}) => Promise<void>;
	isSubmittingJobTemplates: boolean;
}
export interface IOrgItems {
	name: string;
	_id: string;
}
export interface IDownloadJobTemplatesForm {
	orgStructureId: string;
}
export interface IJobTemplatesHeaderReturns {
	isDownloadModalOpened: boolean;
	openDownloadModal: () => void;
	closeDownloadModal: () => void;
	onDownloadSubmit: ({orgStructureId}: IDownloadJobTemplatesForm) => void;
	isSubmitting: boolean;
	error: Error | null;
}
