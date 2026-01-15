import {IElasticResponse} from '@bloovo/web-core/ui';
import {FieldValues} from 'react-hook-form';
import {FormActionHandlers} from '@core-adapter/_lib/model/form.type';

export interface IFolder {
	_id: string;
	name: string;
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

export interface IFolderModalState {
	isOpen: boolean;
	folder?: IFolder;
}

export interface IFolderModalProps {
	state: IFolderModalState;
	onClose: () => void;
}

export interface IFolderFormValues {
	name: string;
	_id?: string;
}

export interface ISubmitFolderArgs {
	actionType: keyof FormActionHandlers;
	payload: FieldValues;
	successMessageKey: string;
	closeModal?: () => void;
	resetForm?: (values: IFolderFormValues) => void;
	folder?: IFolder;
}

export interface IUseFolderActionsReturn {
	isLoading: boolean;
	submitFolder: (args: ISubmitFolderArgs) => Promise<void>;
	folderActions: ({id}: {id?: string}) => FormActionHandlers;
}
