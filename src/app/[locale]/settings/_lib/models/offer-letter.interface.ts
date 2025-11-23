import {IElasticResponse, IKbListCardItem} from '@bloovo/web-core/ui';
import {IDynamicDocumentForm} from '@settings/_lib/models/dynamic-documents-interface';

export interface IOffersLetterItem extends IKbListCardItem {
	_id: string;
	created_at: string;
	content: string;
	name: string;
	deleted?: boolean;
}
export interface IOffersLetterDoc extends IElasticResponse {
	docs: IOffersLetterItem[];
}
export interface IOffersLetterDocs {
	isLoading: boolean;
	offersData?: IOffersLetterDoc;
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
	onClickPreviewButton: ({doc}: {doc: IOffersLetterItem}) => void;
	offerLetterRequiredPermissions: {
		add: string[];
		deleteRestore: string[];
		edit: string[];
	};
	handleCreateDoc: () => void;
	closePreviewModalContent: () => void;
	isPreviewModalContentOpened: boolean;
	selectedPreviewDoc: IOffersLetterItem | null;
}
export interface IRoutingDocumentFormReturn {
	variables?: string[];
	isUpdateMode: boolean;
	onSubmit: (values: IDynamicDocumentForm) => void;
	isSubmitLoading: boolean;
	submitLabel: string;
	selectedDoc?: IOffersLetterItem;
	goBack: () => void;
	openPreviewModalContent: () => void;
	closePreviewModalContent: () => void;
	isPreviewModalContentOpened: boolean;
}
