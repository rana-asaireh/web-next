import {IDynamicDocumentForm} from '@settings/_lib/models/dynamic-documents-interface';
import {IRoutingDocItem} from '@settings/_lib/models/routing-docs.interface';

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
