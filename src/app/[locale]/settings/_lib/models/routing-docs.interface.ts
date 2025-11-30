import {IElasticResponse, IKbListCardItem} from '@bloovo/web-core/ui';
import {Errors} from '@bloovo/web-core/models';

export interface IRoutingDocItem extends IKbListCardItem {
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
	onClickCreateButton: () => void;
	closePreviewModalContent: () => void;
	isPreviewModalContentOpened: boolean;
	selectedPreviewDoc: IRoutingDocItem | null;
	documentError: Errors | null;
}
export interface IRoutingDocumentFormReturn {
	variables?: string[];
	isUpdateMode: boolean;
	onSubmit: (values: IRoutingDocumentForm) => void;
	isSubmitLoading: boolean;
	submitLabel: string;
	selectedDoc?: IRoutingDocItem;
	goBack: () => void;
	openPreviewModalContent: () => void;
	closePreviewModalContent: () => void;
	isPreviewModalContentOpened: boolean;
	error: Errors | null;
}
export interface IRoutingDocumentForm {
	name: string;
	content: string;
}
