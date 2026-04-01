import {IElasticResponse, IKbListCardItem, InputSchema} from '@bloovo/web-core/ui';
import {ActionType} from '@core-adapter/_lib/model/form.type';
import {UseFormReturn} from 'react-hook-form';

export interface ISharedDocuments extends IKbListCardItem {
	file_name: string;
	file_key: string;
	updated_at: string;
	description: string;
	deleted: boolean;
}
export interface ISharedDocumentsList extends IElasticResponse {
	docs: ISharedDocuments[];
}
export interface ISharedDocumentsReturn {
	documentsList: ISharedDocumentsList | undefined;
	isLoading: boolean;
	page: number;
	totalPages: number;
	sharedDocumentsRequiredPermissions: {
		add: string[];
		deleteRestore: string[];
		edit: string[];
	};
	onClickEditButton: ({document}: {document: ISharedDocuments}) => void;
	onClickDeleteButton: ({
		document,
		actionType
	}: {
		document: ISharedDocuments;
		actionType: ActionType;
	}) => Promise<void>;
	isCreateDocModalOpen: boolean;
	onCloseEmployeeForm: () => void;
	openCreateDocModal: () => void;
	selectedDocument: ISharedDocuments | null;
}
export interface IAgencyShearedDocumentsFormData {
	description: string;
	file_key: string;
	file_name: string;
	agencyId?: string;
	_id?: string;
}
export interface IDocumentFormModalReturn {
	form: UseFormReturn<IAgencyShearedDocumentsFormData>;
	inputSchema: InputSchema[];
	isSubmitting: boolean;
	isEditMode: boolean;
	handleSubmit: (formData: IAgencyShearedDocumentsFormData) => void;
	handleClose: () => void;
}
export interface IDocumentFormModalBase {
	selectedDocument: ISharedDocuments | null;
	onClose: () => void;
	agencyId: string;
}
export interface IDocumentFormModalProps extends IDocumentFormModalBase {
	opened: boolean;
}
export interface IDocumentFormCardProps {
	document: ISharedDocuments;
	requiredPermissions: {
		add: string[];
		deleteRestore: string[];
		edit: string[];
	};
	onClickEditButton: ({document}: {document: ISharedDocuments}) => void;
	onClickDeleteButton: ({
		document,
		actionType
	}: {
		document: ISharedDocuments;
		actionType: ActionType;
	}) => Promise<void>;
}
