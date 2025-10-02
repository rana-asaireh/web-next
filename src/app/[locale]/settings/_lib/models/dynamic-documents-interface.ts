import {
	IElasticResponse,
	IKbListCardItem,
	InputSchema
} from '@bloovo/web-core/ui';

export interface IDynamicDocument extends IKbListCardItem {
	content: string;
	deleted: boolean;
	created_at: string;
	updatedAt: string;
}

export interface IDynamicDocumentsList extends IElasticResponse {
	docs: IDynamicDocument[];
}
export interface IDynamicDocuments {
	isLoading: boolean;
	handleDeleteConfirm: ({item}: {item: IDynamicDocument}) => Promise<void>;
	handleEdit: ({docId}: {docId: string}) => void;
	documentsData?: IDynamicDocumentsList;
	dynamicDocumentsRequiredPermissions: {
		add: string[];
		deleteRestore: string[];
		edit: string[];
	};
	handleCreateDoc: () => void;
}
export interface IDynamicDocumentForm {
	name: string;
	content: string;
}
export interface ICreateDynamicDocumentProps {
	id?: string;
}
export interface IDynamicDocumentFormReturn {
	variables?: IVariablesItem[];
	isUpdateMode: boolean;
	onSubmit: (values: IDynamicDocumentForm) => void;
	inputSchema: InputSchema[];
	createUpdateIsLoading: boolean;
	selectedDoc?: IDocument;
	title: string;
	submitLabel: string;
}
export interface IVariablesList extends IElasticResponse {
	data: IVariablesItem[];
}
export interface IVariablesItem {
	name: string;
	description: string;
}
export interface IDocument extends IElasticResponse {
	name: string;
	content: string;
	data: IDocumentItem;
}
export interface IDocumentItem {
	name: string;
	content: string;
}
