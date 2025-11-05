import {IElasticResponse, IKbListCardItem} from '@bloovo/web-core/ui';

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
	handleDeleteConfirm: ({
		docId,
		docName,
		deleted
	}: {
		docId: string;
		docName: string;
		deleted: boolean;
	}) => Promise<void>;
	handleEdit: ({docId}: {docId: string}) => void;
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
}
