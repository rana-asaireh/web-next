import {IElasticResponse, IKbListCardItem} from '@bloovo/web-core/ui';

export interface IDynamicDocument extends IKbListCardItem {
	content: string;
	deleted: boolean;
	created_at: string;
	updatedAt: string;
}

export interface IDynamicDocumentsList extends IElasticResponse {
	docs: IDynamicDocument[];
	limit: number;
	totalDocs: number;
}
export interface IDynamicDocuments {
	isLoading: boolean;
	handleDeleteConfirm: ({item}: {item: IDynamicDocument}) => Promise<void>;
	handleEdit: ({docId}: {docId: string}) => void;
	documentsData?: IDynamicDocumentsList;
	dynamicRequiredPermissions: {
		add: string[];
		deleteRestore: string[];
		edit: string[];
	};
}
export enum DaynmicDocumentFilterStatusOptionsEnum {
	ACTIVE = 'active',
	DELETED = 'deleted',
	ALL = 'all'
}
