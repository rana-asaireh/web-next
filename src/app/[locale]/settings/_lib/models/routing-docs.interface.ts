import {IElasticResponse, IKbListCardItem} from '@bloovo/web-core/ui';
import {Errors} from '@bloovo/web-core/models';
import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';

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
	routingDocsRequiredPermissions: {
		add: string[];
		deleteRestore: string[];
		edit: string[];
	};
	onClickCreateButton: () => void;
	documentError: Errors | null;
}
export interface IRoutingDocumentFormReturn {
	variables?: string[];
	selectedDoc?: IRoutingDocItem;
	onSubmit: (values: IRoutingDocumentForm) => void;
	isSubmitLoading: boolean;
	submitLabel: string;
	goBack: () => void;
	error: Errors | null;
	title: string;
	createUpdatePermissions: IKbProtectedItem;
}
export interface IRoutingDocumentForm {
	name: string;
	content: string;
}
