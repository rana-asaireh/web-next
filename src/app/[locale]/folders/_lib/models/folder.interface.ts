import {IElasticResponse, IKbListCardItem} from '@bloovo/web-core/ui';
import {FieldValues} from 'react-hook-form';
import {FormActionHandlers} from '@core-adapter/_lib/model/form.type';

export interface IFolder extends IKbListCardItem {
	parent?: string;
	created_at: string;
	updated_at: string;
	created_by?: {
		full_name?: string;
		at?: string;
	};
	updated_by?: {
		full_name?: string;
		at?: string;
	};
	deleted?: boolean;
}

export interface IFolderList extends IElasticResponse {
	docs: IFolder[];
}

export interface IFolderCardProps {
	folder: IFolder;
}

export interface IFolderModalProps {
	folder?: IFolder;
	isOpenFolderModal: boolean;
	modalTitle: string;
	submitLabel: string;
	onClose: () => void;
}

export interface IFolderFormValues {
	name: string;
	_id?: string;
}

export interface ISubmitFolderArgs {
	actionType: keyof FormActionHandlers;
	payload: FieldValues;
	closeModal?: () => void;
	resetForm?: () => void;
}

export interface IUseFolderActionsReturn {
	isLoadingSubmitFolder: boolean;
	submitFolder: (args: ISubmitFolderArgs) => Promise<void>;
	folderActions: ({id}: {id?: string}) => FormActionHandlers;
	isOpenFolderModal: boolean;
	selectedFolder: IFolder | undefined;
	handleCloseModal: () => void;
	handleCreateClick: () => void;
	handleClickEdit: (folder: IFolder) => void;
	handleClickDeleteOrRestore: (folder: IFolder, actionType: 'delete' | 'restore') => Promise<void>;
}
