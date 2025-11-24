import {IElasticResponse, IKbListCardItem} from '@bloovo/web-core/ui';
import {IDynamicDocumentForm} from '@settings/_lib/models/dynamic-documents-interface';
import {Errors} from '@bloovo/web-core/models';

export interface IRoutingDocItem extends IKbListCardItem {
	_id: string;
	created_at: string;
	content: string;
	name: string;
	deleted?: boolean;
}
export interface IRoutingDoc extends IElasticResponse {
	docs: IRoutingDocItem[];
}
export interface IRoutingDocs {
	isLoading: boolean;
	documentsData?: IRoutingDoc;
	onClickDeleteButton: ({
		docId,
		docName,
		deleted
	}: {
		docId: string;
		docName: string;
		deleted: boolean;
	}) => Promise<void>;
	onClickEditButton: ({docId}: {docId: string}) => void;
	onClickPreviewButton: ({doc}: {doc: IRoutingDocItem}) => void;
	routingDocsRequiredPermissions: {
		add: string[];
		deleteRestore: string[];
		edit: string[];
	};
	handleCreateDoc: () => void;
	closePreviewModalContent: () => void;
	isPreviewModalContentOpened: boolean;
	selectedPreviewDoc: IRoutingDocItem | null;
	documentError: Errors | null;
}
export interface IRoutingDocumentFormReturn {
	variables?: string[];
	isUpdateMode: boolean;
	onSubmit: (values: IDynamicDocumentForm) => void;
	isSubmitLoading: boolean;
	submitLabel: string;
	selectedDoc?: IRoutingDocItem;
	goBack: () => void;
	openPreviewModalContent: () => void;
	closePreviewModalContent: () => void;
	isPreviewModalContentOpened: boolean;
}
